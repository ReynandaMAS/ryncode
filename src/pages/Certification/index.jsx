import { motion } from "framer-motion";
import ContentLayout from "../../components/ContentLayout";
import SectionTitle from "../../components/SectionTitle";
import certificates from "../../response/certificates";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";

const Certification = () => {
  return (
    <ContentLayout>
      <div className="flex flex-col gap-10">
        <section className="flex flex-col gap-6">
          <SectionTitle>Certification</SectionTitle>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {certificates.map((certificate, id) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (id % 2) * 0.1 }}
                className="glass rounded-2xl border border-white/10 p-2"
              >
                <Zoom>
                  <img
                    src={certificate.image}
                    alt={`${certificate.title}-image`}
                    loading="lazy"
                    className="h-56 w-full rounded-xl border border-white/10 object-cover"
                    onContextMenu={(e) => e.preventDefault()}
                  />
                </Zoom>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </ContentLayout>
  );
};

export default Certification;