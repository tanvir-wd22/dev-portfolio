import logo  from '../assets/logo.png';
import { Link } from 'react-scroll';
// eslint-disable-next-line no-unused-vars
import { motion } from 'motion/react';

const Header = () => {
  const navigation = [
    { title: 'Home', link: 'home', value: '' },
    {
      title: 'Skills',
      link: 'skills',
      value: '01',
      delay: 0.1,
    },
    {
      title: 'Experience',
      link: 'experience',
      value: '02',
      delay: 0.2,
    },
    {
      title: 'Project',
      link: 'project',
      value: '03',
      delay: 0.3,
    },
    {
      title: 'Contact',
      link: 'contact',
      value: '04',
      delay: 0.4,
    },
  ];

  return (
    <div className="h-20 shadow-lg shadow-teal-300/10 px-4 lg:px-0 sticky top-0 z-50 bg-slate-900">
      <div className="max-w-6xl mx-auto h-full flex justify-between items-center">
        <div>
          <img
            src={logo}
            alt="logo"
            className="w-14 opacity-75 hover:opacity-100 duration-200 cursor-pointer"
          />
        </div>
        <div className="hidden sm:inline-flex items-center gap-7">
          <div className="flex text-sm gap-7">
            {navigation?.map((item) => (
              <Link
                to={item?.link}
                smooth={true}
                duration={500}
                offset={-80}
                key={item?.title}
                className="font-medium cursor-pointer duration-300 hover:text-teal-300 "
              >
                <motion.button
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.1, delay: item?.delay }}
                >
                  <span className="text-teal-300">
                    {item?.value && `${item.value}. `}
                  </span>
                  <span className="uppercase tracking-wide">{item?.title}</span>
                </motion.button>
              </Link>
            ))}
          </div>
          <motion.a
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            href="/Resume.pdf"
            target="_blank"
            className="px-4 py-2 rounded-md font-medium text-teal-300 text-sm tracking-wider uppercase border border-teal-300 hover:bg-teal-300/10 duration-200"
          >
            Resume
          </motion.a>
        </div>
      </div>
    </div>
  );
};

export default Header;
