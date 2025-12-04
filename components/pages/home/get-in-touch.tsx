'use client'

import { motion, Variants } from "framer-motion"

const GetInTouch = () => {
    // Animation variants
    const fadeUpVariants: Variants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.7, ease: "easeOut" }
        }
    }

    return (
        <div className="min-h-screen pt-32 flex items-center" id="contact">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="text-center mb-16">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeUpVariants}
                        className="inline-flex items-center gap-3 mb-6 motion-optimize"
                    >
                        <div className="w-12 h-0.5 bg-linear-to-r from-transparent to-emerald-400" />
                        <span className="text-emerald-400 font-light tracking-widest text-sm uppercase">Get In Touch</span>
                        <div className="w-12 h-0.5 bg-linear-to-l from-transparent to-emerald-400" />
                    </motion.div>

                    <motion.h2
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeUpVariants}
                        transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                        className="text-5xl md:text-6xl lg:text-6xl font-bold text-white mb-6 motion-optimize"
                    >
                        <span className="bg-linear-to-r from-green-300 to-emerald-400 bg-clip-text text-transparent">
                            Contact Us
                        </span>
                    </motion.h2>

                    <motion.p
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeUpVariants}
                        transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
                        className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed motion-optimize"
                    >
                        Ready to experience luxury in the heart of Malam Jabba? Let&apos;s start planning your unforgettable mountain getaway.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    {/* Contact Information - Compact */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeUpVariants}
                        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                        className="space-y-6 motion-optimize"
                    >
                        <div className="bg-linear-to-br from-slate-800/40 to-slate-900/60 rounded-2xl p-6 border border-emerald-400/20">
                            <h3 className="text-2xl font-bold text-white mb-6">Let&apos;s Connect</h3>

                            {/* Contact Details Grid */}
                            <div className="grid grid-cols-1 gap-4">
                                {/* Phone & Email Row */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="group cursor-pointer">
                                        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/30 border border-slate-700/50 group-hover:border-emerald-400/30 transition-all duration-300">
                                            <div className="w-10 h-10 bg-emerald-400/10 rounded-lg flex items-center justify-center border border-emerald-400/20">
                                                <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="text-white font-semibold text-sm group-hover:text-emerald-300 transition-colors duration-300">
                                                    +92 123 456 7890
                                                </p>
                                                <p className="text-slate-400 text-xs">24/7 Available</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="group cursor-pointer">
                                        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/30 border border-slate-700/50 group-hover:border-emerald-400/30 transition-all duration-300">
                                            <div className="w-10 h-10 bg-emerald-400/10 rounded-lg flex items-center justify-center border border-emerald-400/20">
                                                <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="text-white font-semibold text-sm group-hover:text-emerald-300 transition-colors duration-300">
                                                    info@lavita.com
                                                </p>
                                                <p className="text-slate-400 text-xs">Quick Response</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Location */}
                                <div className="group">
                                    <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/30 border border-slate-700/50">
                                        <div className="w-10 h-10 bg-emerald-400/10 rounded-lg flex items-center justify-center border border-emerald-400/20">
                                            <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-white font-semibold text-sm">Malam Jabba Road</p>
                                            <p className="text-slate-400 text-xs">Swat Valley, Pakistan</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Hours */}
                                <div className="group">
                                    <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/30 border border-slate-700/50">
                                        <div className="w-10 h-10 bg-emerald-400/10 rounded-lg flex items-center justify-center border border-emerald-400/20">
                                            <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-white font-semibold text-sm">24/7 Operations</p>
                                            <p className="text-slate-400 text-xs">Check-in: 2PM | Check-out: 12PM</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Social Links */}
                            <div className="pt-6 border-t border-slate-700/50 mt-6">
                                <p className="text-slate-400 text-sm mb-4 text-center">Follow Our Journey</p>
                                <div className="flex justify-center gap-3">
                                    {[
                                        { icon: "M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z", name: "Twitter" },
                                        { icon: "M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z", name: "Facebook" },
                                        { icon: "M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.042-3.441.219-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.001 12.017 24.001c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z", name: "Instagram" }
                                    ].map((social, index) => (
                                        <motion.a
                                            key={social.name}
                                            href="#"
                                            className="w-10 h-10 bg-slate-800/50 rounded-lg flex items-center justify-center border border-slate-700/50 hover:bg-emerald-400/10 hover:border-emerald-400/30 transition-all duration-300 group"
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            <svg className="w-4 h-4 text-slate-400 group-hover:text-emerald-400 transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                                                <path d={social.icon} />
                                            </svg>
                                        </motion.a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form - Compact */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeUpVariants}
                        transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                        className="bg-linear-to-br from-slate-800/30 to-slate-900/50 rounded-2xl p-6 border border-emerald-400/20 motion-optimize"
                    >
                        <h3 className="text-2xl font-bold text-white mb-6">Send us a Message</h3>

                        <form className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <input
                                        type="text"
                                        placeholder="First Name *"
                                        required
                                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-emerald-400/50 focus:bg-slate-800/70 transition-all duration-300 text-sm"
                                    />
                                </div>
                                <div>
                                    <input
                                        type="text"
                                        placeholder="Last Name *"
                                        required
                                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-emerald-400/50 focus:bg-slate-800/70 transition-all duration-300 text-sm"
                                    />
                                </div>
                            </div>

                            <div>
                                <input
                                    type="email"
                                    placeholder="Email Address *"
                                    required
                                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-emerald-400/50 focus:bg-slate-800/70 transition-all duration-300 text-sm"
                                />
                            </div>

                            <div>
                                <select
                                    required
                                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white focus:outline-none focus:border-emerald-400/50 focus:bg-slate-800/70 transition-all duration-300 text-sm"
                                >
                                    <option value="">Select Inquiry Type</option>
                                    <option value="booking">Room Booking</option>
                                    <option value="corporate">Corporate Retreat</option>
                                    <option value="wedding">Wedding &amp; Events</option>
                                    <option value="adventure">Adventure Activities</option>
                                    <option value="general">General Inquiry</option>
                                </select>
                            </div>

                            <div>
                                <textarea
                                    placeholder="Your Message *"
                                    required
                                    rows={3}
                                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-emerald-400/50 focus:bg-slate-800/70 transition-all duration-300 text-sm resize-none"
                                />
                            </div>

                            <motion.button
                                type="submit"
                                className="w-full py-4 bg-linear-to-r from-emerald-500 to-green-500 text-white font-bold text-lg rounded-xl hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-500 border border-emerald-400/30"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Send Message
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

export default GetInTouch
