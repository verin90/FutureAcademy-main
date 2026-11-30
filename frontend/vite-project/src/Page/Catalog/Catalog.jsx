import { audiences, courses, types } from '../../content';
import { Tiles } from '../../Shared/Blocks';

export default function Catalog() {
    return <div className="shell page-stack">
        <h1>Все программы обучения</h1>
        {audiences.map((group) => <section className="page-section" id={group.id} key={group.id}>
            <div className="catalog-audience">
                <img src={group.icon} alt="" /><h2>{group.name} <small>{group.age}</small></h2>
            </div>
            <Tiles items={courses.filter((course) => course.audience === group.id)} base="/courses" label={(course) => types[course.type]} />
        </section>)}
    </div>;
}
