import './Button.css';

function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  type = 'button',
  ...rest
}) {
  const classes = ['btn', `btn--${variant}`, `btn--${size}`, className]
    .filter(Boolean)
    .join(' ');

  if (href) {
    return (
      <a className={classes} href={href} {...rest}>
        <span className="btn__label">{children}</span>
      </a>
    );
  }

  return (
    <button className={classes} type={type} {...rest}>
      <span className="btn__label">{children}</span>
    </button>
  );
}

export default Button;
