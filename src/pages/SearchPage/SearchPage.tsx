import "./SearchPage.styles.css";

import {SearchUsersWidget} from "../../widgets/SearchUsersWidget/ui";

export const SearchPage = () => {
    return (
        <section className='SearchPageContainer'>
            <SearchUsersWidget />
        </section>
    );
};
