
import React from 'react';
import AnimatedSection from '../common/AnimatedSection';

const FormField: React.FC<{ id: string, label: string, type?: string, component?: 'input' | 'textarea' }> = ({ id, label, type = 'text', component = 'input' }) => {
    const commonProps = {
        id,
        name: id,
        placeholder: " ",
        className: "floating-label-input block w-full px-4 py-3 rounded-xl bg-light-bg-secondary dark:bg-dark-bg border border-light-border dark:border-dark-border focus:ring-2 focus:ring-light-accent dark:focus:ring-dark-accent focus:outline-none transition-all duration-300",
    };
    return (
        <div className="floating-label-container">
            {component === 'input' ? <input type={type} {...commonProps} /> : <textarea rows={4} {...commonProps}></textarea>}
            <label htmlFor={id} className="floating-label text-light-text/60 dark:text-dark-text-soft">
                {label}
            </label>
        </div>
    );
};

const ContactPage: React.FC = () => {
    return (
        <div className="min-h-screen py-20 flex items-center justify-center bg-light-bg-secondary dark:bg-dark-bg">
            <div className="container mx-auto px-6">
                <AnimatedSection>
                    <div className="max-w-4xl mx-auto bg-light-bg dark:bg-dark-bg-secondary rounded-3xl shadow-2xl overflow-hidden p-8 md:p-12">
                        <div className="text-center">
                            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-wider">Get in Touch</h1>
                            <p className="mt-4 max-w-xl mx-auto text-light-text/70 dark:text-dark-text-soft">
                                Have a question, a comment, or a partnership inquiry? We'd love to hear from you.
                            </p>
                        </div>

                        <form className="mt-10 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <FormField id="firstName" label="First Name" />
                                <FormField id="lastName" label="Last Name" />
                            </div>
                            <FormField id="email" label="Email Address" type="email" />
                            <FormField id="subject" label="Subject" />
                            <FormField id="message" label="Your Message" component="textarea" />
                            <div>
                                <button type="submit" className="w-full py-4 px-8 font-semibold rounded-full bg-light-accent text-white dark:bg-dark-accent dark:text-dark-bg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-glow-orange-light dark:hover:shadow-glow-orange-dark focus:outline-none focus:ring-4 focus:ring-light-accent/50 dark:focus:ring-dark-accent/50">
                                    Send Message
                                </button>
                            </div>
                        </form>
                    </div>
                </AnimatedSection>
            </div>
        </div>
    );
};

export default ContactPage;
