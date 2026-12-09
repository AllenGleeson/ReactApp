import { FiArrowUpRight } from 'react-icons/fi';

// Trailing marker for links that open in a new tab, with text for screen readers.
const NewTabIcon = () => (
    <>
        <FiArrowUpRight className="new-tab-icon" aria-hidden="true" />
        <span className="visually-hidden">(opens in a new tab)</span>
    </>
);

export default NewTabIcon;
