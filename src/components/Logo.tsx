import Image from 'next/image';

type Props = {
  className?: string;
  priority?: boolean;
};

export default function Logo({className = '', priority = false}: Props) {
  return (
    <Image
      src="/logo.svg"
      alt="Weston Horizon"
      width={210}
      height={60}
      priority={priority}
      className={className}
    />
  );
}
