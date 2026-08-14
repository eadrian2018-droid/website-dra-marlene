import {
  ArrowRight,
  Calendar,
  MessageCircle,
  Star,
} from "lucide-react";

import { Link } from "react-router-dom";

import { useLanguage } from "../../context/LanguageContext";
import { site } from "../../config/site";

import heroImage from "../../assets/images/hero/hero.jpg";

import "./Hero.css";


export default function Hero() {

  const { t, language } = useLanguage();


  const whatsappMessage = encodeURIComponent(
    t.whatsapp.message
  );


  return (

    <section className="hero">

      <div className="hero-container">


        <div className="hero-left">


          <div className="hero-badge">

            <span>

              {t.hero.eyebrow}

            </span>

          </div>



          <h1 className="hero-title">


            <span>

              {t.hero.titleFirst}

            </span>


            <span>

              {t.hero.titleSecond}

            </span>


            <span className="green">

              {t.hero.titleThird}

            </span>


          </h1>



          <div className="hero-line" />



          <p className="hero-text">

            {t.hero.description}

          </p>



          <div className="hero-buttons">


            <Link

              to="/contact"

              className="btn-primary"

            >

              <Calendar size={18} />

              {t.hero.primaryButton}

            </Link>




            <Link

              to="/treatments"

              className="btn-secondary"

            >

              {t.hero.secondaryButton}

              <ArrowRight size={18} />

            </Link>


          </div>




          <a

            href={`https://wa.me/${site.whatsapp}?text=${whatsappMessage}`}

            target="_blank"

            rel="noreferrer"

            className="hero-contact"

          >


            <div className="hero-contact-icon">

              <MessageCircle size={18} />

            </div>



            <div>


              <small>

                {language === "en"
                  ? "Need immediate assistance?"
                  : "¿Necesitas ayuda inmediata?"}

              </small>



              <strong>

                {language === "en"
                  ? "Let's Talk About Your Smile"
                  : "Hablemos sobre tu sonrisa"}

              </strong>


            </div>


          </a>


        </div>





        <div className="hero-right">


          <div className="hero-image-wrapper">


            <svg

              className="hero-wave"

              viewBox="0 0 260 900"

              preserveAspectRatio="none"

              aria-hidden="true"

            >

              <path

                d="
                  M260 0
                  C60 120,
                  40 770,
                  260 900
                  L0 900
                  L0 0
                  Z
                "

                fill="white"

              />

            </svg>



            <div className="hero-image-overlay" />



            <img

              src={heroImage}

              alt="Dra. Marlene Group dental care"

              className="hero-image"

            />




            <div className="hero-floating-card">


              <div className="hero-floating-top">


                <div

                  className="hero-stars"

                  aria-label="Five-star rating"

                >

                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />

                </div>



                <span>

                  4.9/5 Rating

                </span>


              </div>





              <h3>

                {language === "en"
                  ? "Trusted by Thousands of Patients"
                  : "Miles de Pacientes Confían en Nosotros"}

              </h3>




              <p>

                {language === "en"
                  ? "Modern technology, affordable prices, and personalized dental care."
                  : "Tecnología moderna, precios accesibles y atención dental personalizada."}

              </p>



            </div>



          </div>


        </div>


      </div>





      <div className="hero-stats">


        <div className="stat-card">


          <h2>

            {t.hero.experienceValue}

          </h2>


          <h4>

            {t.hero.experienceTitle}

          </h4>


          <p>

            {language === "en"
              ? "Providing quality dental care with modern techniques."
              : "Brindando atención dental de calidad con técnicas modernas."}

          </p>


        </div>





        <div className="stat-card">


          <h2>

            {t.hero.patientsValue}

          </h2>


          <h4>

            {t.hero.patientsTitle}

          </h4>


          <p>

            {language === "en"
              ? "Beautiful smiles created for families from Mexico and the USA."
              : "Creando sonrisas hermosas para familias de México y Estados Unidos."}

          </p>


        </div>





        <div className="stat-card">


          <h2>

            4.9★

          </h2>


          <h4>

            {t.hero.ratingTitle}

          </h4>


          <p>

            {t.hero.ratingText}

          </p>


        </div>





        <div className="stat-card">


          <h2>

            100%

          </h2>


          <h4>

            {language === "en"
              ? "Modern Technology"
              : "Tecnología Moderna"}

          </h4>


          <p>

            {language === "en"
              ? "Digital dentistry, premium materials, and advanced equipment."
              : "Odontología digital, materiales premium y equipo avanzado."}

          </p>


        </div>



      </div>


    </section>

  );

}

