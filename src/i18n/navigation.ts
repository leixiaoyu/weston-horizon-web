import {createNavigation} from 'next-intl/navigation';
import {routing} from './routing';

// Locale-aware navigation helpers. Use these instead of the raw next/link
// and next/navigation APIs so links automatically include the locale prefix.
export const {Link, redirect, usePathname, useRouter, getPathname} =
  createNavigation(routing);
