import EventCard from "@/components/EventCard.";
import ExploreBtn from "@/components/ExploreBtn";
import { time } from "console";
import { title } from "process";
import { events } from "@/lib/constants";

const Home = () => {
  return (
    <section>
      <h1 className="text-center">
        The Hub for Every Dev <br /> Event You can't Miss.
      </h1>
      <p className="text-center mt-5">
        Hackathons, Meetups, and Conferences, All in One Place
      </p>

      <ExploreBtn />

      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>
        <ul className="events">
          {events.map((event, index) => (
            <li key={index}>
              {/* <EventCard title={event.title} image={event.image}/> */}
              <EventCard {...event}/>

            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Home;
