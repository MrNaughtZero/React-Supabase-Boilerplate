import '../styles/index.scss';

export default function InputField({ label, id, type = 'text', placeholder, error, registration, disabled }) {
    const autocompleteMap = {
        email: 'email',
        password: 'current-password',
        newPassword: 'new-password',
        confirmPassword: 'new-password',
        username: 'username',
        name: 'name',
        firstName: 'given-name',
        lastName: 'family-name',
        phone: 'tel',
        phoneNumber: 'tel',
        address: 'street-address',
        city: 'address-level2',
        state: 'address-level1',
        zipCode: 'postal-code',
        zip: 'postal-code',
        postalCode: 'postal-code',
        country: 'country',
        company: 'organization',
        jobTitle: 'organization-title',
        url: 'url',
        website: 'url',
    };
    const autocompleteValue = autocompleteMap[id] || id || 'off';

    return (
        <>
            <label htmlFor={id}>{label}</label>
            <input
                id={id}
                type={type}
                placeholder={placeholder}
                autoComplete={autocompleteValue}
                {...registration}
                disabled={disabled}
            />
            {error && <p className='form-error'>{error.message}</p>}
        </>
    );
}
