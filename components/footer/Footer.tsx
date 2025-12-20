import Link from "next/link";
import {Terminal, Github, Twitter, Linkedin, Heart, Bug} from "lucide-react";

export default function Footer() {
    return (
        <footer className="w-full border-t home text-white/60 pt-16 pb-8 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    {/* Brand Column */}
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4 group">
                            <Bug className="w-5 h-5 text-white"/>
                            <span className="text-xl font-bold tracking-tighter">StackSimplify</span>
                        </Link>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Making terminal errors accessible for the next generation of developers. Powered by Gemini
                            2.5 Flash.
                        </p>
                    </div>

                    {/* Product Links */}
                    <div>
                        <h4 className="font-semibold my-2 text-sm uppercase tracking-widest text-white/50">Product</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/normalize"
                                      className="text-muted-foreground hover:text-blue-400 transition-colors">Normalize
                                Error</Link></li>
                            <li><Link href="/docs"
                                      className="text-muted-foreground hover:text-blue-400 transition-colors">Documentation</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Resources Links */}
                    <div>
                        <h4 className="font-semibold my-2 text-sm uppercase tracking-widest text-white/50">Community</h4>
                        <ul className="space-y-2 text-sm mb-3">
                            <li><Link href="https://discord.com/channels/1451774576815243407/1451774577393930352" className="text-muted-foreground hover:text-blue-400 transition-colors">Discord
                                Server</Link></li>
                            <li><Link href="https://github.com/jeet7122/error-normalizer/issues" className="text-muted-foreground hover:text-blue-400 transition-colors">GitHub
                                Issues</Link></li>
                        </ul>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h4 className="font-semibold mb-4 text-sm uppercase tracking-widest text-white/50">Follow
                            Us</h4>
                        <div className="flex gap-4">
                            <Link href="https://github.com/jeet7122/error-normalizer"
                                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 border border-white/5 transition-all">
                                <Github className="w-5 h-5 text-white/70"/>
                            </Link>
                            <Link href="#"
                                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 border border-white/5 transition-all">
                                <Twitter className="w-5 h-5 text-white/70"/>
                            </Link>
                            <Link href="https://www.linkedin.com/in/jeet-thakkar-054ba123b"
                                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 border border-white/5 transition-all">
                                <Linkedin className="w-5 h-5 text-white/70"/>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div
                    className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-white/30 flex items-center gap-1">
                        © 2025 StackSimplify. Built with <Heart className="w-3 h-3 text-red-500 fill-red-500"/> for
                        beginners.
                    </p>
                </div>
            </div>
        </footer>
    );
}