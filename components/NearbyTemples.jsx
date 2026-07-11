import { useEffect, useState } from "react";
import { temples } from "../src/data/temples";
import TempleCard from "./TempleCard";

function NearbyTemples() {

    const [nearby, setNearby] = useState([]);

    useEffect(() => {

        navigator.geolocation.getCurrentPosition(
            () => {
                setNearby(temples);
            }
        );

    }, []);

    return (
        <section
            id="nearby"
            className="bg-orange-50 py-20 px-6"
        >

            <div className="max-w-7xl mx-auto">

                <h2 className="text-4xl font-bold mb-10">
                    Temples Near You
                </h2>

                <div className="grid md:grid-cols-3 gap-8">

                    {nearby.map((temple) => (
                        <TempleCard key={temple.id} temple={temple} />
                    ))}

                </div>

            </div>

        </section>
    );
}

export default NearbyTemples;