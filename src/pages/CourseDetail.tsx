import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { courses as staticCourses } from '@/data/trainingData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, ArrowLeft, Clock, ShieldCheck, MapPin, Loader2 } from 'lucide-react';
import { TrainingService } from '@/services/trainingService';

export default function CourseDetail() {
    const { id } = useParams<{ id: string }>();
    const [course, setCourse] = useState<any | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadCourse() {
            setLoading(true);
            try {
                // Try DB first
                if (id) {
                    const dbCourse = await TrainingService.getCourseById(id);
                    if (dbCourse) {
                        setCourse(dbCourse);
                    } else {
                        // Fallback to static
                        const staticCourse = staticCourses.find(c => c.id === id);
                        setCourse(staticCourse || null);
                    }
                }
            } catch (error) {
                console.error("Error loading course:", error);
                const staticCourse = staticCourses.find(c => c.id === id);
                setCourse(staticCourse || null);
            } finally {
                setLoading(false);
            }
        }
        loadCourse();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
            </div>
        );
    }

    if (!course) {
        return (
            <div className="container py-20 text-center">
                <h1 className="text-4xl font-bold mb-4">Course Not Found</h1>
                <p className="mb-8 text-muted-foreground">The course you are looking for does not exist.</p>
                <Button asChild>
                    <Link to="/training">Back to Training</Link>
                </Button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background pb-20">
            <Helmet>
                <title>{course.title} - Mobizilla Training</title>
                <meta name="description" content={course.shortDescription} />
            </Helmet>

            {/* Breadcrumb / Back */}
            <div className="bg-muted py-4">
                <div className="container px-4 mx-auto">
                    <Button variant="ghost" size="sm" asChild className="pl-0 hover:bg-transparent">
                        <Link to="/training" className="flex items-center text-muted-foreground hover:text-foreground">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Training Programs
                        </Link>
                    </Button>
                </div>
            </div>

            {/* Hero Content */}
            <section className="bg-muted pb-12 pt-4">
                <div className="container px-4 mx-auto">
                    <div className="grid gap-8 lg:grid-cols-2">
                        <div>
                            <Badge className="mb-4 text-sm" variant="secondary">{course.level} Level</Badge>
                            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
                                {course.title}
                            </h1>
                            <p className="text-lg text-muted-foreground mb-6">
                                {course.shortDescription}
                            </p>

                            <div className="flex flex-wrap gap-4 mb-8 text-sm font-medium">
                                <div className="flex items-center gap-2 px-3 py-1 bg-background rounded-full border">
                                    <Clock className="w-4 h-4 text-primary" />
                                    {course.duration}
                                </div>
                                <div className="flex items-center gap-2 px-3 py-1 bg-background rounded-full border">
                                    <ShieldCheck className="w-4 h-4 text-primary" />
                                    Certificate Included
                                </div>
                                <div className="flex items-center gap-2 px-3 py-1 bg-background rounded-full border">
                                    <MapPin className="w-4 h-4 text-primary" />
                                    Bangalore
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 items-center">
                                <div className="text-3xl font-bold text-primary">{course.price}</div>
                                <Button size="lg" asChild className="w-full sm:w-auto">
                                    <a href={course.googleFormUrl} target="_blank" rel="noopener noreferrer">Enroll Now</a>
                                </Button>
                            </div>
                        </div>

                        <div className="relative aspect-video rounded-xl overflow-hidden shadow-lg border-4 border-background">
                            <img
                                src={course.imageUrl}
                                alt={course.title}
                                className="object-cover w-full h-full"
                            />
                            {/* Overlay gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Details Grid */}
            <section className="py-12 container px-4 mx-auto">
                <div className="grid gap-12 lg:grid-cols-3">

                    {/* Left Column: Description & Syllabus */}
                    <div className="lg:col-span-2 space-y-12">
                        <div>
                            <h2 className="text-2xl font-bold mb-4">Course Overview</h2>
                            <div className="prose max-w-none text-muted-foreground">
                                <p>{course.detailedDescription}</p>
                            </div>
                        </div>

                        {course.keyLearningOutcomes && course.keyLearningOutcomes.length > 0 && (
                            <div>
                                <h2 className="text-2xl font-bold mb-6">Key Learning Outcomes</h2>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {course.keyLearningOutcomes.map((outcome: string, idx: number) => (
                                        <div key={idx} className="flex gap-3 items-start p-4 rounded-lg bg-secondary/20 border">
                                            <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                            <span className="text-sm font-medium">{outcome}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {course.targetAudience && course.targetAudience.length > 0 && (
                            <div>
                                <h2 className="text-2xl font-bold mb-4">Who Should Attend?</h2>
                                <ul className="list-disc pl-5 text-muted-foreground space-y-2">
                                    {course.targetAudience.map((audience: string, idx: number) => (
                                        <li key={idx}>{audience}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* Right Column: Highlights & Sticky Enroll */}
                    <div className="space-y-8">
                        {course.highlights && course.highlights.length > 0 && (
                            <Card>
                                <CardHeader>
                                    <CardTitle>Course Highlights</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {course.highlights.map((highlight: string, idx: number) => (
                                        <div key={idx} className="flex items-center gap-3 text-sm">
                                            <div className="w-2 h-2 rounded-full bg-primary" />
                                            {highlight}
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>
                        )}

                        <div className="bg-primary/5 p-6 rounded-xl border border-primary/20">
                            <h3 className="font-bold text-lg mb-2 text-primary">Ready to Start?</h3>
                            <p className="text-sm text-muted-foreground mb-4">{course.promotionalText}</p>
                            <Button className="w-full" asChild>
                                <a href={course.googleFormUrl} target="_blank" rel="noopener noreferrer">Secure Your Spot</a>
                            </Button>
                        </div>
                    </div>

                </div>
            </section>

            {/* Course Video Preview (Specific to Basic Course) */}
            {(course.id === 'basic-mobile-repair' || course.title === 'Basic Mobile Repair Training') && (
                <section className="py-16 bg-background border-t">
                    <div className="container px-4 mx-auto max-w-4xl text-center">
                        <div className="mb-10">
                            <Badge className="mb-4" variant="outline">Course Preview</Badge>
                            <h2 className="text-3xl font-bold mb-4">Watch Our Training in Action</h2>
                            <p className="text-muted-foreground">Get a glimpse of what you'll learn in our basic mobile repair program.</p>
                        </div>
                        <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-background ring-1 ring-border">
                            <iframe
                                src="https://www.youtube.com/embed/kT4o4Vmvr3M"
                                title="Basic Mobile Repair Training Preview"
                                className="absolute inset-0 w-full h-full"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                    </div>
                </section>
            )}

            {/* Enrollment Section */}
            <section id="enrollment" className="py-16 bg-muted/30 border-t">
                <div className="container px-4 mx-auto max-w-4xl">
                    <div className="text-center mb-10">
                        <Badge className="mb-4">Registration</Badge>
                        <h2 className="text-3xl font-bold mb-4">Enrollment Process</h2>
                        <p className="text-muted-foreground">Follow these simple steps to confirm your admission.</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 mb-12">
                        {/* Step 1 & 2 */}
                        <Card className="border-l-4 border-l-primary">
                            <CardContent className="pt-6">
                                <div className="mb-4 flex items-center gap-3">
                                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">1</div>
                                    <h3 className="font-bold text-lg">Scan & Pay</h3>
                                </div>
                                <p className="text-sm text-muted-foreground mb-6">
                                    Scan the QR code below to pay the course fee of <span className="font-bold text-foreground">{course.price}</span>.
                                </p>

                                <div className="flex justify-center p-4 bg-white rounded-lg border shadow-sm w-fit mx-auto">
                                    <img
                                        src="/images/20260221_205921.jpg.jpeg"
                                        alt="Payment QR Code"
                                        className="w-48 h-48 object-contain"
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        {/* Step 3 */}
                        <Card className="border-l-4 border-l-primary">
                            <CardContent className="pt-6">
                                <div className="mb-4 flex items-center gap-3">
                                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">2</div>
                                    <h3 className="font-bold text-lg">Fill Form & Upload</h3>
                                </div>
                                <p className="text-sm text-muted-foreground mb-4">
                                    After payment, complete the form below and <strong>upload the payment screenshot</strong> as proof.
                                </p>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                    <li className="flex gap-2">
                                        <CheckCircle className="w-4 h-4 text-green-500" />
                                        Review your details carefully
                                    </li>
                                    <li className="flex gap-2">
                                        <CheckCircle className="w-4 h-4 text-green-500" />
                                        Ensure screenshot is clear
                                    </li>
                                    <li className="flex gap-2">
                                        <CheckCircle className="w-4 h-4 text-green-500" />
                                        Submit to confirm enrollment
                                    </li>
                                </ul>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Google Form Embed */}
                    <div className="bg-white p-2 rounded-xl shadow-lg border">
                        <iframe
                            src={course.googleFormUrl ? `${course.googleFormUrl}${course.googleFormUrl.includes('?') ? '&' : '?'}embedded=true` : ''}
                            width="100%"
                            height="800"
                            frameBorder="0"
                            marginHeight={0}
                            marginWidth={0}
                            className="w-full bg-gray-50"
                            title="Enrollment Form"
                        >
                            Loading form...
                        </iframe>
                    </div>

                </div>
            </section>
        </div>
    );
}

