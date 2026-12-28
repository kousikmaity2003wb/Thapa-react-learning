
const EventProps = () => {
    const handlewelcomeuser = (user) => {
        alert(`wellcom ${user}`);
    };

    const handlehover = () => {
        alert("mouse hover");
    };

    return (
        <WelcomeUser
            onButtonClick={() => handlewelcomeuser("kousik")}
            onMouseEnter={handlehover}
        />
    );
};

const WelcomeUser = (props) => {
    const { onButtonClick, onMouseEnter } = props;

    const handleGreeting = () => {
        console.log(`Hey User, Welcome`);
        onButtonClick();
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-5">
            <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-200 flex flex-col sm:flex-row items-center gap-5">

                <button
                    onClick={onButtonClick}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg shadow-md transition-all duration-300 hover:scale-105"
                >
                    Click
                </button>

                <button
                    onMouseEnter={onMouseEnter}
                    className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-lg shadow-md transition-all duration-300 hover:scale-105"
                >
                    Hover Me
                </button>

                <button
                    onClick={handleGreeting}
                    className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-3 rounded-lg shadow-md transition-all duration-300 hover:scale-105"
                >
                    Greeting
                </button>

            </div>
        </div>
    );
};

export default EventProps;
