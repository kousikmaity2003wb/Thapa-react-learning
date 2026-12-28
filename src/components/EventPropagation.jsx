const EventPropagation = () => {
    function grantparentchild() {
        console.log("grant parent click")
    }

    const parentchild = () => {
        console.log("parent child click")
    }

    const child = (event) => {
        event.stopPropagation();
        console.log("child click");
    }
    return (
        <section className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
            <div className="bg-blue-100 border-2 border-blue-500 rounded-xl p-10" onClick={grantparentchild}>
                <div className="bg-green-100 border-2 border-green-500 rounded-lg p-8" onClick={parentchild}>


                    <button className="bg-pink-500 text-white px-8 py-4 rounded-lg font-semibold shadow-lg cursor-pointer" onClick={child}>parent child</button>
                </div>
            </div>
        </section>
    )
}

export default EventPropagation