import "./Memberships.css";

import {
  Award,
  GraduationCap,
  ShieldCheck,
  HeartHandshake,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";


export default function Memberships() {

  const { t } = useLanguage();


  return (

    <section className="memberships section">

      <div className="container">


        <div className="memberships-header">


          <span className="section-tag">

            {t.memberships.tag}

          </span>



          <h2>

            {t.memberships.titleFirst}

            <br />

            {t.memberships.titleSecond}

          </h2>



          <p>

            {t.memberships.description}

          </p>


        </div>



        <div className="memberships-grid">



          <div className="membership-item">


            <Award className="membership-icon" />



            <h3>

              {t.memberships.adaTitle}

            </h3>



            <span>

              {t.memberships.adaMember}

            </span>



            <small className="membership-id">

              {t.memberships.adaId}

            </small>


          </div>





          <div className="membership-item">


            <ShieldCheck className="membership-icon" />



            <h3>

              {t.memberships.evidenceTitle}

            </h3>



            <span>

              {t.memberships.evidenceText}

            </span>


          </div>





          <div className="membership-item">


            <GraduationCap className="membership-icon" />



            <h3>

              {t.memberships.educationTitle}

            </h3>



            <span>

              {t.memberships.educationText}

            </span>


          </div>





          <div className="membership-item">


            <HeartHandshake className="membership-icon" />



            <h3>

              {t.memberships.careTitle}

            </h3>



            <span>

              {t.memberships.careText}

            </span>


          </div>



        </div>


      </div>


    </section>

  );

}