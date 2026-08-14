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
      title: t.whyChooseUs.cards.adaTitle,
      text: t.whyChooseUs.cards.adaText,
    },

    {
      icon: ScanLine,
      title: t.whyChooseUs.cards.digitalTitle,
      text: t.whyChooseUs.cards.digitalText,
    },

    {
      icon: HeartHandshake,
      title: t.whyChooseUs.cards.personalizedTitle,
      text: t.whyChooseUs.cards.personalizedText,
    },

  ];


  return (

    <section className="why">

      <div className="container">


        {/* ================= HEADER ================= */}


        <div className="why-header">


          <span className="why-label">

            {t.whyChooseUs.label}

          </span>



          <h2>

            {t.whyChooseUs.titleFirst}

            <br />

            <span>

              {t.whyChooseUs.titleSecond}

            </span>

          </h2>



          <p className="why-description">

            {t.whyChooseUs.description}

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

                {t.whyChooseUs.locationTitle}

              </h3>




              <p>

                {t.whyChooseUs.locationText}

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


            {t.whyChooseUs.ctaBadge}


          </span>





          <h3>


            {t.whyChooseUs.ctaTitleFirst}


            <br />


            {t.whyChooseUs.ctaTitleSecond}



          </h3>






          <p>


            {t.whyChooseUs.ctaText}



          </p>






          <Link

            to="/contact"

            className="why-button"

          >



            {t.whyChooseUs.ctaButton}



            <ArrowRight size={18} />


          </Link>




        </div>



      </div>


    </section>

  );

}