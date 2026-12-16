import { redirect } from 'next/navigation';

export const metadata = {
  title: 'Shop the Collection',
  description: 'Explore the VYQOUR fashion collection.',
};

export default function FormerShowroomRoute() {
  redirect('/shop');
}
