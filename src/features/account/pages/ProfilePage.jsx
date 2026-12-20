import { usePage } from '@/hooks/usePage';
import { useProfile } from '../api/accountQueries';
import AccountHead from '../components/AccountHead';
import AccountSecurity from '../components/AccountSecurity';
import ProfileForm from '../components/ProfileForm';

export default function ProfilePage() {
  usePage({
    bodyClass: 'inner-page account-page profile-page',
    title: 'My Profile | Trip Quickly',
    description:
      'Manage your Trip Quickly profile: name, gender, date of birth and email.',
  });
  const { data: profile } = useProfile();

  return (
    <>
      <AccountHead title="My Profile">Add or update your personal details.</AccountHead>
      {profile && <ProfileForm profile={profile} />}
      <AccountSecurity />
    </>
  );
}
