import { temples } from "../src/data/temples";
import TempleCard from "./TempleCard";

function TempleGrid() {
    return (
        <section
            id="temples"
            className="max-w-7xl mx-auto px-6 py-20"
        >

            <div className="flex justify-between items-center mb-10">

                <h2 className="text-4xl font-bold">
                    Famous Temples
                </h2>

                <button className="text-orange-500 font-semibold">
                    View All
                </button>

            </div>

            <div className="grid md:grid-cols-3 gap-8">

                {temples.map((temple) => (
                    <TempleCard key={temple.id} temple={temple} />
                ))}

            </div>

        </section>
    );
}

export default TempleGrid;