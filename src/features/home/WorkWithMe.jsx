import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaStore, FaShoppingCart, FaSlidersH, FaMagic, FaCopy, FaCheck, FaLinkedin } from 'react-icons/fa';
import projects from '../projects/projectData';
import { overviewImageUrl, projectThemeVars } from '../projects/projectUtils';
import './WorkWithMe.css';
import NewTabIcon from '../../components/NewTabIcon';

const CONTACT_EMAIL = 'allen_gleeson@hotmail.com';

const SERVICES = [
    {
        icon: FaStore,
        title: 'Small business websites',
        text: 'A fast, modern site for your shop, trade, club or local business that shows what you do and makes it easy for customers to reach you.',
    },
    {
        icon: FaShoppingCart,
        title: 'Online shops',
        text: 'Product catalogues, shopping carts and secure payments, so customers can browse and buy from you online.',
    },
    {
        icon: FaSlidersH,
        title: 'Admin & content management',
        text: 'An admin area where you update your own offers, news, products or services, without needing a developer for every change.',
    },
    {
        icon: FaMagic,
        title: 'Website redesigns',
        text: 'Give an outdated site a fresh look that works on phones and tablets, while keeping the content your customers rely on.',
    },
];

// Projects to show as examples, with a line about what each one demonstrates.
export const EXAMPLES = [
    { slug: 'barron-sports', blurb: 'A live website for a shop in Ennis, with products, special offers and an admin area for staff.' },
    { slug: 'summit-football-league', blurb: 'A football league website with news, fixtures, club pages and a full admin area for league staff.' },
    { slug: 'ellas-design', blurb: 'An online shop for a clothing designer, with a cart, Stripe checkout and product management.' },
];

const examples = EXAMPLES
    .map(({ slug, blurb }) => ({ project: projects.find((p) => p.slug === slug), blurb }))
    .filter(({ project }) => project);

async function copyText(text) {
    if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return;
    }
    // Fallback for browsers without the Clipboard API.
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'absolute';
    field.style.left = '-9999px';
    document.body.appendChild(field);
    field.select();
    document.execCommand('copy');
    field.remove();
}

const CopyEmail = () => {
    const [status, setStatus] = useState('idle'); // idle | copied | failed
    const timer = useRef();

    useEffect(() => () => clearTimeout(timer.current), []);

    const handleCopy = async () => {
        try {
            await copyText(CONTACT_EMAIL);
            setStatus('copied');
        } catch {
            setStatus('failed');
        }
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setStatus('idle'), 2500);
    };

    return (
        <div className="copy-email">
            <span className="copy-email-address">{CONTACT_EMAIL}</span>
            <button type="button" className="btn-accent" onClick={handleCopy}>
                {status === 'copied' ? <FaCheck /> : <FaCopy />}
                {status === 'copied' ? 'Copied' : 'Copy email'}
            </button>
            <span className="visually-hidden" aria-live="polite">
                {status === 'copied' && 'Email address copied'}
                {status === 'failed' && 'Could not copy. Please select the email address and copy it.'}
            </span>
        </div>
    );
};

const WorkWithMe = () => {
    return (
        <section id="work-with-me" className="section" aria-labelledby="work-heading">
            <h2 id="work-heading" className="section-heading">Work With Me</h2>
            <p className="section-intro work-intro">
                Have a project in mind? As well as looking for my next role, I build websites for small
                businesses, shops and clubs, from a simple site that shows what you do to an online shop
                or an admin area where you manage your own content.
            </p>

            <div className="service-grid">
                {SERVICES.map(({ icon: Icon, title, text }) => (
                    <div key={title} className="service-card">
                        <span className="service-icon" aria-hidden="true"><Icon /></span>
                        <h3 className="service-title">{title}</h3>
                        <p className="service-text">{text}</p>
                    </div>
                ))}
            </div>

            {examples.length > 0 && (
                <>
                    <h3 className="work-subheading">Examples of my work</h3>
                    <div className="example-grid">
                        {examples.map(({ project, blurb }) => (
                            <Link
                                key={project.slug}
                                to={`/projects/${project.slug}`}
                                className="example-card"
                                style={projectThemeVars(project)}
                            >
                                <div className="example-media">
                                    <img src={overviewImageUrl(project.fields.overviewImage)} alt="" loading="lazy" />
                                </div>
                                <div className="example-body">
                                    <h4 className="example-title">{project.fields.title}</h4>
                                    <p className="example-text">{blurb}</p>
                                    <span className="example-cta">See the project →</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </>
            )}

            <div className="contact-panel">
                <div className="contact-panel-text">
                    <h3 className="contact-panel-title">Get in touch</h3>
                    <p>
                        Tell me a little about your business and what you'd like your website to do, and
                        I'll get back to you.
                    </p>
                </div>
                <div className="contact-panel-actions">
                    <CopyEmail />
                    <a href="https://www.linkedin.com/in/allen-gleeson" className="contact-alt-link" target="_blank" rel="noopener noreferrer">
                        <FaLinkedin /> Or message me on LinkedIn <NewTabIcon />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default WorkWithMe;
