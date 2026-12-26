
const NetflixSeries = ({data}) => {

    const {img_url, name, rating, description, watch_url } = data;

    return (<li>
        <div>
            <img src={img_url} alt="image" width="40%" height="40%" />
        </div>
        <h2>Name:{name}</h2>
        <h3>Rating:{rating}</h3>
        <h3> Summary:{description}</h3>

        <a href={watch_url} target="_blank">
            <button>Watch Now</button>
        </a>
    </li>

    )
}

export default NetflixSeries