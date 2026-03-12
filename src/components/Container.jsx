import { twMerge } from 'tailwind-merge';

const Container = ({ children, className, id }) => {
  const newClassName = twMerge(
    'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
    className
  );
  return (
    <section id={id} className={newClassName}>
      {children}
    </section>
  );
};

export default Container;
