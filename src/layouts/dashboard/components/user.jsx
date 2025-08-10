import { ReactComponent as ChevronDownIcon } from '@assets/icons/chevron-down.svg';
import { ReactComponent as UserIcon } from '@assets/images/user.svg';
import { userAtom } from '@atoms';
import { useAtomValue } from 'jotai';
import '../styles/user.scss';

export default function User({ setIsOpen, isOpen }) {
    const user = useAtomValue(userAtom);
    return (
        <div className={`user ${isOpen ? 'user--open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
            <div className='user-icon'>
                <UserIcon width={34} height={36} />
            </div>
            <div className='user-info'>
                <span className='user-info__username'>{user.profile.firstName}</span>
                <span className='user-info__role'>{user.profile.role}</span>
            </div>
            <div className='user-chevron'>
                <ChevronDownIcon width={10} height={7} />
            </div>
        </div>
    );
}
