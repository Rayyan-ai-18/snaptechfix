import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";

interface BlogPostProps {
    title: string;
    slug: string;
    content: React.ReactNode;
}

export default function BlogPostTemplate({ title, slug, content }: BlogPostProps) {
    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <Helmet>
                <title>{title} | SnapTechFix Blog</title>
                <meta name="description" content={`${title} - Read more on SnapTechFix Blog. Expert repair advice and industry insights.`} />
                <link rel="canonical" href={`https://snaptechfix.com/blog/${slug}`} />
            </Helmet>

            <article className="prose lg:prose-xl mx-auto">
                <h1 className="text-3xl md:text-5xl font-bold mb-6">{title}</h1>
                <div className="text-sm text-muted-foreground mb-8">Published in 2025 by SnapTechFix Experts</div>

                <div className="mb-8">
                    {content}
                </div>

                <section className="bg-muted p-6 rounded-xl my-8 not-prose">
                    <h3 className="text-xl font-bold mb-2">Need Expert Repair?</h3>
                    <p className="mb-4">SnapTechFix offers 30-min doorstep service in Jayanagar & Bangalore.</p>
                    <div className="flex gap-4">
                        <a href="tel:+917483517447">
                            <Button>Call +91 74835 17447</Button>
                        </a>
                        <a href="https://wa.me/917483517447?text=Saw+your+blog+post%2C+need+help">
                            <Button variant="outline">WhatsApp Us</Button>
                        </a>
                    </div>
                </section>

                {/* NAP Footer for Blog - redundant if global footer has it, but good for "stats" to have it in body content sometimes, but user asked for "footer NAP" in blog posts specifically in point 5: "NAP footer".
             I will rely on the global footer for now as it's cleaner, but I'll add a small address block here. */}
                <div className="text-sm text-muted-foreground border-t pt-4 mt-8">
                    <strong>Snap Tech Fix</strong><br />
                    Shop No. XX, 86/1, 4th Block, Jayanagar, Bengaluru 560011<br />
                    +91 74835 17447
                </div>
            </article>
        </div>
    );
}
