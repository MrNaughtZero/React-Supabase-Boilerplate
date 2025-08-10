import { FormProvider, useForm } from 'react-hook-form';
import { isFormSubmittingAtom } from '@atoms';
import { withMinimumDelay } from '@helpers/form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSetAtom } from 'jotai';
import '../styles/index.scss';

export default function Form({ schema, defaultValues = {}, onSubmit, children, realTime = false }) {
    const setIsFormSubmitting = useSetAtom(isFormSubmittingAtom);
    const methods = useForm({
        resolver: zodResolver(schema),
        defaultValues,
        mode: realTime ? 'onChange' : 'onSubmit',
    });

    return (
        <FormProvider {...methods}>
            <form
                onSubmit={methods.handleSubmit(async (data) => {
                    await withMinimumDelay(() => onSubmit(data, methods), setIsFormSubmitting, 500);
                })}
                className='form'
            >
                {typeof children === 'function' ? children(methods) : children}
            </form>
        </FormProvider>
    );
}
