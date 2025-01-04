import React from 'react';
import PhoneNumberInput from './PhonenumberInput';
import TextField from './TextField';
import TextInput from './TextInput';

const InputTypeBase = ({ value, onChange, placeholder, label, required, type, error, length, acceptedFormats, maxSize, onFileSelect }) => {
    const renderInput = () => {
        switch (+type) {
            case 1: // Short Text
                return (
                    <TextInput
                        type="text"
                        className="my-2 text-black w-full"
                        value={value}
                        onChange={onChange}
                        placeholder={placeholder}
                        label={label}
                        required={required}
                        error={error}
                    />
                );
            case 2: // Long Text
                return (
                    <TextField
                        type="number"
                        value={value}
                        onChange={onChange}
                        placeholder={placeholder}
                        title={title}
                        required={required}
                        error={error}
                        value={value}
                        rows={length}
                    ></TextField>
                );
            case 3: // Number
                return (
                    <TextInput
                        type="number"
                        className="my-2 text-black w-full"
                        value={value}
                        onChange={onChange}
                        placeholder={placeholder}
                        title={title}
                        required={required}
                        error={error}
                        value={value}
                        rows={length}
                    />
                );
            case 4: // Date
                return (
                    <TextField
                        type="date"
                        value={value}
                        onChange={onChange}
                        placeholder={placeholder}
                        title={title}
                        required={required}
                        error={error}
                        value={value}
                        rows={length}
                    />
                );
            case 5: // Color
                return (
                    <ColorFilter
                        type="color"
                        value={value}
                        onChange={onChange}
                        placeholder={placeholder}
                        title={title}
                        required={required}
                        error={error}
                        value={value}
                        rows={length}
                    />
                );
            case 6: // Single Choice Option
                return (
                    <select
                        value={value}
                        onChange={onChange}
                        placeholder={placeholder}
                        title={title}
                        required={required}
                        error={error}
                        value={value}
                        rows={length}
                    >
                        <option value="">Select an option</option>
                        <option value="option1">Option 1</option>
                        <option value="option2">Option 2</option>
                        <option value="option3">Option 3</option>
                    </select>
                );
            case 7: // Multiple Choice Option
                return (
                    <div className="flex flex-col space-y-2">
                        {["Option 1", "Option 2", "Option 3"].map((opt, index) => (
                            <label key={index} className="inline-flex items-center">
                                <input
                                    type="checkbox"
                                    value={opt}
                                    checked={value.includes(opt)}
                                    onChange={(e) => {
                                        const selected = [...value];
                                        if (e.target.checked) {
                                            selected.push(opt);
                                        } else {
                                            const idx = selected.indexOf(opt);
                                            if (idx > -1) selected.splice(idx, 1);
                                        }
                                        onChange(selected);
                                    }}
                                    className="form-checkbox h-5 w-5 text-blue-600"
                                />
                                <span className="ml-2 text-gray-700">{opt}</span>
                            </label>
                        ))}
                    </div>
                );
            case 8: // Image
                return (
                    <input
                        type="file"
                        accept="image/*"
                        onChange={onChange}
                        type={"number"}
                        value={value}
                        onChange={onChange}
                        title={title}
                        required={required}
                        error={error}
                        value={value}
                        acceptedFormats={acceptedFormats}
                        maxSize={maxSize}
                        onFileSelect={onFileSelect}
                        className='w-full'
                    />
                );
            case 9: // Video
                return (
                    <input
                        type="file"
                        accept="video/*"
                        onChange={onChange}
                        type={"number"}
                        value={value}
                        onChange={onChange}
                        title={title}
                        required={required}
                        error={error}
                        value={value}
                        acceptedFormats={acceptedFormats}
                        maxSize={maxSize}
                        onFileSelect={onFileSelect}
                    />
                );
            case 10: // Voice
                return (
                    <input
                        type="file"
                        accept="audio/*"
                        onChange={onChange}
                        type={"number"}
                        value={value}
                        onChange={onChange}
                        title={title}
                        required={required}
                        error={error}
                        value={value}
                        acceptedFormats={acceptedFormats}
                        maxSize={maxSize}
                        onFileSelect={onFileSelect}
                    />
                );
            case 11: // PhoneNumber
                return (
                    <PhoneNumberInput
                        type="file"
                        accept="audio/*"
                        onChange={onChange}
                        type={"number"}
                        value={value}
                        onChange={onChange}
                        title={title}
                        required={required}
                        error={error}
                        value={value}
                    />
                );
            case 12: // PhoneNumber
                return (
                    <PhoneNumberInput
                        type="file"
                        accept="audio/*"
                        onChange={onChange}
                        type={"number"}
                        value={value}
                        onChange={onChange}
                        title={title}
                        required={required}
                        error={error}
                        value={value}
                    />
                );
            default:
                return <div>Unsupported input type</div>;
        }
    };

    return (
        <div className='w-full'>
            {renderInput()}
        </div>
    );
};

export default InputTypeBase;
