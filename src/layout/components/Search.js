import React from 'react';
import './Search.css';

class Search extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            query: props.imitialQuery || ''
        };
    }
    handleChange = (e) => { this.setState({ query: e.target.value }) };
    handleSubmit = (e) => {
        e.preventDefault();
        const q = this.state.query.trim();
        // если пусто — используем запасной запрос (fallback) или "matrix"
        this.props.onSearch(q || this.props.fallback || 'matrix');
    };

    render() {
        return (
            <div className="search-bar">
                <form onSubmit={this.handleSubmit}>
                    <input
                        type="text"
                        placeholder="Искать фильм..."
                        value={this.state.query}
                        onChange={this.handleChange}
                    />
                    <button type="submit">Поиск</button>
                </form>
            </div>
        );
    }

}
export default Search;