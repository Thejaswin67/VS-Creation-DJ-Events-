import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Calendar, MapPin } from "lucide-react";

const events = [
  {
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxESiUyMG5pZ2h0Y2x1YiUyMGV2ZW50JTIwbGlnaHRpbmd8ZW58MXx8fHwxNzgyODAzNzUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    name: "Neon Night Festival",
    type: "Music Festival",
    location: "Mumbai Convention Center",
    date: "June 15, 2026",
    description: "Premium DJ setup with state-of-the-art sound system and spectacular lighting"
  },
  {
    image: "https://images.unsplash.com/photo-1712068534065-f56c36e21759?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwZGVjb3JhdGlvbiUyMGZsb3dlcnMlMjBlbGVnYW50fGVufDF8fHx8MTc4MjgwMzc1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    name: "Elegant Wedding Celebration",
    type: "Wedding",
    location: "Taj Palace Gardens",
    date: "May 22, 2026",
    description: "Luxurious floral arrangements with ambient lighting and romantic ambiance"
  },
  {
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMHBhcnR5JTIwY2VsZWJyYXRpb24lMjBiYWxsb29uc3xlbnwxfHx8fDE3ODI3NTYwNDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    name: "Birthday Bash Extravaganza",
    type: "Birthday Party",
    location: "Private Residence, Delhi",
    date: "April 10, 2026",
    description: "Vibrant balloon decorations with DJ entertainment and party lighting"
  },
  {
    image: "https://images.unsplash.com/photo-1543283864-0eba98564bd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBldmVudCUyMHN0YWdlJTIwc2V0dXB8ZW58MXx8fHwxNzgyODAzNzUxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    name: "Corporate Annual Gala",
    type: "Corporate Event",
    location: "JW Marriott Ballroom",
    date: "March 5, 2026",
    description: "Professional event setup with premium audio-visual equipment"
  },
  {
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwc3RhZ2UlMjBsaWdodHMlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3ODI4MDM3NTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    name: "Summer Concert Series",
    type: "Concert",
    location: "Outdoor Amphitheater",
    date: "February 14, 2026",
    description: "Massive stage setup with dynamic lighting and professional DJ console"
  },
  {
    image: "https://images.unsplash.com/photo-1623422830560-133908174680?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwcGFydHklMjBkZWNvcmF0aW9uJTIwbmlnaHR8ZW58MXx8fHwxNzgyODAzNzUxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    name: "Garden Party Under Stars",
    type: "Private Party",
    location: "Luxury Villa, Goa",
    date: "January 20, 2026",
    description: "Enchanting outdoor setup with fairy lights and premium sound system"
  }
];

export function EventsSection() {
  return (
    <section
      id="events"
      className="relative py-20 bg-gradient-to-b from-[#0d1419] via-[#131C25] to-[#1a2632] overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#F3B982] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#E1F2F0] rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl mb-4 text-[#E1F2F0]">
            Previous Events Showcase
          </h2>
          <p className="text-xl text-[#E1F2F0]/60 max-w-2xl mx-auto">
            Explore our portfolio of unforgettable events we've brought to life
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-[#131C25]/40 backdrop-blur-lg border border-[#F3B982]/20 hover:border-[#F3B982]/40 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="relative h-64 overflow-hidden">
                <ImageWithFallback
                  src={event.image}
                  alt={event.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#131C25] via-[#131C25]/50 to-transparent opacity-60" />
                
                {/* Event type badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-[#F3B982]/90 backdrop-blur-sm rounded-full text-[#131C25] text-sm">
                  {event.type}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl mb-3 text-[#E1F2F0] group-hover:text-[#F3B982] transition-colors">
                  {event.name}
                </h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-[#E1F2F0]/60 text-sm">
                    <MapPin className="w-4 h-4 mr-2 text-[#F3B982]" />
                    {event.location}
                  </div>
                  <div className="flex items-center text-[#E1F2F0]/60 text-sm">
                    <Calendar className="w-4 h-4 mr-2 text-[#F3B982]" />
                    {event.date}
                  </div>
                </div>

                <p className="text-[#E1F2F0]/70 text-sm">
                  {event.description}
                </p>
              </div>

              {/* Hover effect overlay */}
              <div className="absolute inset-0 border-2 border-[#F3B982] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
