const Button = ({ children, onClick, type = 'button', variant = 'primary', className = '', disabled = false }) => {
  const baseClasses = 'px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100';
  
  const variants = {
    primary: 'bg-gradient-to-r from-farmbridge-700 to-farmbridge-600 dark:from-farmbridge-500 dark:to-farmbridge-400 text-white hover:shadow-xl',
    secondary: 'bg-gradient-to-r from-gray-500 to-gray-600 dark:from-gray-600 dark:to-gray-700 text-white hover:shadow-xl',
    danger: 'bg-gradient-to-r from-red-600 to-red-700 dark:from-red-500 dark:to-red-600 text-white hover:shadow-xl',
    outline: 'border-2 border-farmbridge-700 dark:border-farmbridge-400 text-farmbridge-700 dark:text-farmbridge-400 hover:bg-farmbridge-50 dark:hover:bg-gray-800'
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
