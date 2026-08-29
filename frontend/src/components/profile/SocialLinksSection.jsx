import { FaGithub, FaGlobe, FaLinkedin } from 'react-icons/fa';
import { SiCodeforces, SiLeetcode } from 'react-icons/si';
import { Field } from '../ui';

export const SocialLinksSection = ({ values, onChange }) => {
  const fields = [
    { key: 'github', label: 'GitHub', icon: <FaGithub />, placeholder: 'GitHub profile URL' },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      icon: <FaLinkedin />,
      placeholder: 'LinkedIn profile URL',
    },
    { key: 'portfolio', label: 'Portfolio', icon: <FaGlobe />, placeholder: 'Portfolio website' },
    {
      key: 'leetcode',
      label: 'LeetCode',
      icon: <SiLeetcode />,
      placeholder: 'LeetCode profile URL',
    },
    {
      key: 'codeforces',
      label: 'Codeforces',
      icon: <SiCodeforces />,
      placeholder: 'Codeforces profile URL',
    },
  ];

  return (
    <section className="grid gap-4 border-t border-black/8 pt-5 first:border-t-0 first:pt-0">
      <h2>Social links</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {fields.map(({ key, label, icon, placeholder }) => (
          <Field key={key} label={label} icon={icon}>
            <input
              value={values[key] || ''}
              onChange={(e) => onChange(key, e.target.value)}
              placeholder={placeholder}
            />
          </Field>
        ))}
      </div>
    </section>
  );
};
