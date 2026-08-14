import "./WhyChooseUs.css";

import { Link } from "react-router-dom";

import {
  ShieldCheck,
  ScanLine,
  HeartHandshake,
  MapPin,
  ArrowRight,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";


export default function WhyChooseUs() {

  const { t } = useLanguage();


  const reasons = [

    {
      icon: ShieldCheck,
      title: t.why.adaTitle,
      text: t.why.adaText,
    },

    {
      icon: ScanLine,
      title: t.why.digitalTitle,
      text: t.why.digitalText,
    },

    {
      icon: HeartHandshake,
      title: t.why.personalizedTitle,
      text: t.why.personalizedText,
    },

  ];


  return (

    <section className="why">

      <div className="container">


        {/* ================= HEADER ================= */}

        <div className="why-header">


          <span className="why-label">

            {t.why.label}

          </span>



          <h2>

            {t.why.titleFirst}

            <br />

            <span>

              {t.why.titleSecond}

            </span>

          </h2>



          <p className="why-description">

            {t.why.description}

          </p>


        </div>



        {/* ================= CARDS ================= */}


        <div className="why-cards">


          {reasons.map((item) => {


            const Icon = item.icon;


            return (


              <article

                key={item.title}

                className="why-card"

              >


                <div className="why-card-icon">


                  <Icon size={26} />


                </div>



                <h3>

                  {item.title}

                </h3>



                <p>

                  {item.text}

                </p>


              </article>


            );


          })}


        </div>





        {/* ================= LOCATION BAR ================= */}


        <div className="why-location">


          <div className="why-location-left">


            <div className="why-location-icon">


              <MapPin size={24} />


            </div>




            <div>


              <h3>

                {t.why.locationTitle}

              </h3>



              <p>

                {t.why.locationText}

              </p>


            </div>


          </div>





          <div className="why-location-right">


            <div className="location-dot"></div>


            <div className="location-line"></div>


            <div className="location-dot active"></div>


          </div>


        </div>





        {/* ================= CTA ================= */}


        <div className="why-cta">


          <span className="why-cta-badge">


            {t.why.badge}


          </span>




          <h3>


            {t.why.ctaTitleFirst}

            <br />

            {t.why.ctaTitleSecond}


          </h3>





          <p>


            {t.why.ctaText}


          </p>





          <Link

            to="/contact"

            className="why-button"

          >


            {t.why.button}


            <ArrowRight size={18} />


          </Link>



        </div>



      </div>


    </section>

  );

}