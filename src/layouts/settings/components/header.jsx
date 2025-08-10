import { useNavigate } from 'react-router-dom';
import { ReactComponent as CloseIcon } from '@assets/icons/close.svg';
import { errorModalForwardToAtom, hasDataChangedAtom, isSettingsModalOpenAtom } from '@atoms';
import { useAtomValue, useSetAtom } from 'jotai';
import '../styles/header.scss';

const SettingsHeader = () => {
    const navigate = useNavigate();
    const setIsModalOpen = useSetAtom(isSettingsModalOpenAtom);
    const hasDataChanged = useAtomValue(hasDataChangedAtom);
    const setErrorModalForwardTo = useSetAtom(errorModalForwardToAtom);

    return (
        <div className='settings-header'>
            <div className='settings-header__inner'>
                <div className='settings-header__inner__left'>
                    <span>Settings</span>
                </div>
                <div className='settings-header__inner__right'>
                    <CloseIcon
                        width={24}
                        height={24}
                        onClick={() => {
                            if (hasDataChanged) {
                                setIsModalOpen(true);
                                setErrorModalForwardTo('/');
                            } else {
                                navigate('/');
                            }
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default SettingsHeader;
