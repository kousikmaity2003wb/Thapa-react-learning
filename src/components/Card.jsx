
const Card = () => {
    // Dynamic variable values
    const name = "jon don";

    // Function call
    function rating() {
        const mat = 5.6;
        return mat;
    }

    let age = 16;

    return (
        <>
            <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">

                <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition duration-300">

                    <img
                        src="pic.jpg"
                        alt="netflix-card"
                        className="w-full h-64 object-cover"
                    />

                    <div className="p-6">

                        <h1 className="text-2xl font-bold text-gray-900 mb-3">
                            Best Movies: {name}
                        </h1>

                        <h2 className="text-lg font-semibold text-yellow-600 mb-5">
                            Rating: ⭐ {rating()}
                        </h2>

                        {/* Conditional Rendering */}
                        <button className={`w-full py-3 rounded-lg font-semibold text-white transition duration-300 ${
                            age >= 18
                                ? "bg-green-600 hover:bg-green-700"
                                : "bg-red-500 hover:bg-red-600"
                        }`}>
                            {age >= 18 ? "Watch Now" : "Not Available"}
                        </button>

                    </div>

                </div>

            </div>
        </>
    );
};

export default Card;
