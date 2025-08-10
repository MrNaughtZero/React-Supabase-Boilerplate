import { Controller, useFormContext } from 'react-hook-form';
import Select from 'react-select';
import '../styles/index.scss';

export default function SelectField({
    label,
    id,
    name,
    options = [],
    error,
    disabled,
    placeholder,
    isMulti = false,
    isClearable = false,
    isSearchable = true,
    rules = {},
    ...props
}) {
    const { control } = useFormContext();
    const customStyles = {
        control: (provided, state) => ({
            ...provided,
            height: '40px',
            minHeight: '40px',
            fontSize: '14px',
            border: '1px solid #e5e7eb',
            borderRadius: '6px',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
            outline: state.isFocused ? '1px solid #d1d5db' : 'none',
            transition: state.isFocused ? 'outline 0.6s ease-in' : 'none',
            animation: state.isFocused ? 'outlineFade 0.6s ease-in forwards' : 'none',
            '&:hover': {
                border: '1px solid #e5e7eb',
                outline: state.isFocused ? '1px solid #d1d5db' : 'none',
            },
        }),
        valueContainer: (provided) => ({
            ...provided,
            padding: '0 14px',
        }),
        input: (provided) => ({
            ...provided,
            margin: '0',
            padding: '0',
        }),
        indicatorSeparator: () => ({
            display: 'none',
        }),
        dropdownIndicator: (provided) => ({
            ...provided,
            color: '#6b7280',
            padding: '0 8px',
            '&:hover': {
                color: '#6b7280',
            },
        }),
        menu: (provided) => ({
            ...provided,
            borderRadius: '6px',
            border: '1px solid #e5e7eb',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            zIndex: 9999,
        }),
        menuList: (provided) => ({
            ...provided,
            padding: '0',
            borderRadius: '6px',
        }),
        option: (provided, state) => ({
            ...provided,
            fontSize: '14px',
            color: state.isSelected ? '#ffffff' : '#374151',
            backgroundColor: state.isSelected ? '#000000' : 'transparent',
            '&:hover': {
                backgroundColor: state.isSelected ? '#000000' : '#e9ecef',
                color: state.isSelected ? '#ffffff' : '#374151',
            },
        }),
        placeholder: (provided) => ({
            ...provided,
            color: '#9ca3af',
            fontSize: '14px',
        }),
    };

    return (
        <>
            <label htmlFor={id} className='select-label'>
                {label}
            </label>
            <Controller
                name={name}
                control={control}
                rules={rules}
                render={({ field }) => (
                    <div className='select-wrapper'>
                        <Select
                            {...field}
                            inputId={id}
                            options={options}
                            styles={customStyles}
                            placeholder={placeholder}
                            isMulti={isMulti}
                            isClearable={isClearable}
                            isSearchable={isSearchable}
                            isDisabled={disabled}
                            className='select-container'
                            classNamePrefix='select'
                            value={field.value ? options.find((option) => option.value === field.value) : null}
                            onChange={(selectedOption) => {
                                field.onChange(isMulti ? selectedOption : selectedOption?.value);
                            }}
                            onFocus={() => {
                                const wrapper = document.querySelector('.select-wrapper');
                                if (wrapper) wrapper.classList.add('select-wrapper--focused');
                            }}
                            onBlur={() => {
                                const wrapper = document.querySelector('.select-wrapper');
                                if (wrapper) wrapper.classList.remove('select-wrapper--focused');
                            }}
                            {...props}
                        />
                    </div>
                )}
            />
            {error && <p className='form-error'>{error.message}</p>}
        </>
    );
}
