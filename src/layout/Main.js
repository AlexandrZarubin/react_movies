import React from 'react'
import './Main.css';
// import Movie from './components/Movie';
import MovieList from './components/MovieList';
import Preloader from './components/Preloader';
import Search from './components/Search';
class Main extends React.Component
{

    state={ 
        movies:[] 
    };

    componentDidMount()
    {
        //fetch('http://www.omdbapi.com/?apikey=6956024b&s=matrix')
        //.then(response=>response.json())
        //.then(data=>this.setState({movies:data.Search}));
        this.searchMovies('matrix');
    }
    
    searchMovies = (str) =>{
        fetch(`https://www.omdbapi.com/?apikey=6956024b&s=${encodeURIComponent(str)}`)
        .then((response) => response.json())
        .then((data) => this.setState({ movies: data.Search || [] }))
        .catch(() => this.setState({ movies: [] }));
    }

    render()
    {
        return(
            <div className='main'>
                <Search onSearch={this.searchMovies} initialQuery="" fallback="matrix" />
                <div className='wrap'>
                    {/* <Movie Title="The Matrix" Year="1999" Type="Movie" Poster="https://m.media-amazon.com/images/M/MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@._V1_SX300.jpg"/> */}
                   {
                        this.state.movies.length?<MovieList movies={this.state.movies}/> : <Preloader/>
                   }
                </div>
            </div>
        )
    }
}
export default Main;
