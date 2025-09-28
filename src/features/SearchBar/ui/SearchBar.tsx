import './SearchBar.styles.css';

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
}
export const SearchBar = (props: SearchBarProps) => {
    const { value, onChange } = props;
    return (
        <div className='SearchControlsRow'>
            <input
                type="text"
                onChange={(e) => {
                    onChange(e.target.value);
                }}
                value={value}
                placeholder="Start typing to search for users..."
                className='SearchInput'
            />
            <button type='button' onClick={() => onChange('')} disabled={!value}>Clear</button>
        </div>
    )
}
