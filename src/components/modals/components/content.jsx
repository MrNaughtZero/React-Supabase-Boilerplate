import Modal from 'react-modal';
import { hasDataChangedAtom, isContentModalErrorAtom, isContentModalOpenAtom, isFormSubmittingAtom } from '@atoms';
import { Button } from '@components/buttons';
import { withMinimumDelay } from '@helpers/form';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import '../styles/content.scss';

export default function ContentModal({
    title,
    subHeading,
    children,
    onSubmit,
    submitButtonText = 'Submit',
    cancelButtonText = 'Cancel',
    className = '',
    overlayClassName = '',
    submitButtonProps = {},
    cancelButtonProps = {},
}) {
    const [isContentModalOpen, setIsContentModalOpen] = useAtom(isContentModalOpenAtom);
    const hasDataChanged = useAtomValue(hasDataChangedAtom);
    const setIsContentModalErrorOpen = useSetAtom(isContentModalErrorAtom);
    const isFormSubmitting = useAtomValue(isFormSubmittingAtom);
    const setIsFormSubmitting = useSetAtom(isFormSubmittingAtom);

    const handleClose = () => {
        if (isFormSubmitting) {
            return;
        }

        if (hasDataChanged) {
            setIsContentModalErrorOpen(true);
        } else {
            setIsContentModalOpen(false);
        }
    };

    const handleSubmit = async () => {
        if (onSubmit && !isFormSubmitting) {
            await withMinimumDelay(() => onSubmit(), setIsFormSubmitting, 500);
        }
    };

    return (
        <Modal
            isOpen={isContentModalOpen}
            className={`content-modal-container ${className}`}
            overlayClassName={`content-modal-overlay ${overlayClassName}`}
            bodyClassName='modal-open'
            ariaHideApp={true}
            onRequestClose={handleClose}
        >
            <div className='content-modal-container__header'>
                {title && (
                    <div className='content-modal-container__header__text'>
                        <h2 className='content-modal-container__header__title'>{title}</h2>
                        {subHeading && <p className='content-modal-container__header__sub-heading'>{subHeading}</p>}
                    </div>
                )}
            </div>

            <div className='content-modal-container__body'>{children}</div>

            <div className='content-modal-container__footer'>
                <Button
                    color='white'
                    onClick={handleClose}
                    fullWidth={false}
                    disabled={isFormSubmitting}
                    {...cancelButtonProps}
                >
                    {cancelButtonText}
                </Button>
                <Button
                    color='black'
                    onClick={handleSubmit}
                    fullWidth={false}
                    disabled={!hasDataChanged || isFormSubmitting}
                    isForm={true}
                    {...submitButtonProps}
                >
                    {submitButtonText}
                </Button>
            </div>
        </Modal>
    );
}
