import type {ReactNode} from 'react';

type ContainerTag = 'div' | 'section' | 'header' | 'footer';

type Props = {
  as?: ContainerTag;
  className?: string;
  children: ReactNode;
};

export default function Container({as: Tag = 'div', className = '', children}: Props) {
  return (
    <Tag className={`mx-auto max-w-6xl px-6 md:px-8 ${className}`.trim()}>
      {children}
    </Tag>
  );
}
