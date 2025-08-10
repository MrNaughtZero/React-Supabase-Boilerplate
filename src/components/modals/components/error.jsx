import Modal from 'react-modal';
import { useNavigate } from 'react-router-dom';
import { ReactComponent as ErrorTriangle } from '@assets/icons/error-triangle.svg';
import {
    errorModalForwardToAtom,
    hasDataChangedAtom,
    isContentModalErrorAtom,
    isContentModalOpenAtom,
    isSettingsModalOpenAtom,
} from '@atoms';
import { Button } from '@components/buttons';
import { useAtom, useSetAtom } from 'jotai';
import '../styles/error.scss';

export default function ErrorModal({ title, message, className = '', overlayClassName = '' }) {
    const [isSettingsModalOpen, setIsSettingsModalOpen] = useAtom(isSettingsModalOpenAtom);
    const [isContentModalErrorOpen, setIsContentModalErrorOpen] = useAtom(isContentModalErrorAtom);
    const [errorModalForwardTo, setErrorModalForwardTo] = useAtom(errorModalForwardToAtom);
    const setHasDataChanged = useSetAtom(hasDataChangedAtom);
    const setIsContentModalOpen = useSetAtom(isContentModalOpenAtom);
    const navigate = useNavigate();

    const isModalOpen = isSettingsModalOpen || isContentModalErrorOpen;

    const handleClose = () => {
        if (isSettingsModalOpen) {
            setIsSettingsModalOpen(false);
        }
        if (isContentModalErrorOpen) {
            setIsContentModalErrorOpen(false);
        }
    };

    const handleLoseChanges = () => {
        if (errorModalForwardTo) {
            navigate(errorModalForwardTo);
            setErrorModalForwardTo(false);
        }

        if (isSettingsModalOpen) {
            setIsSettingsModalOpen(false);
        }
        if (isContentModalErrorOpen) {
            setIsContentModalErrorOpen(false);
            setIsContentModalOpen(false);
        }

        setHasDataChanged(false);
    };

    return (
        <Modal
            isOpen={isModalOpen}
            className={`error-modal-container ${className}`}
            overlayClassName={`error-modal-overlay ${overlayClassName}`}
            bodyClassName='modal-open'
            ariaHideApp={true}
            onRequestClose={handleClose}
        >
            <div className='error-modal-container__icon'>
                <ErrorTriangle />
            </div>
            <div className='error-modal-container__content'>
                <h2 className='error-modal-container__content__title'>{title}</h2>
                <p className='error-modal-container__content__message'>{message}</p>
            </div>

            <div className='error-modal-container__actions'>
                <Button className='btn btn--red' onClick={handleLoseChanges}>
                    Lose Changes
                </Button>
                <Button className='btn btn--black' onClick={handleClose}>
                    Go Back
                </Button>
            </div>
        </Modal>
    );
}
