  /* eslint-disable @next/next/no-img-element */
  import React from "react";
  import Link from "next/link";
  import ItemLayout from "./ItemLayout";

  const AboutDetails = () => {
    return (
      <section className="sm:px-20 sm:pb-20 px-5 pb-5 w-full">
        <div className="grid grid-cols-12 gap-4 xs:gap-6  md:gap-8 w-full">
          <ItemLayout
            className={
              "col-span-full lg:col-span-8 row-span-2 flex-col items-start"
            }
          >
            <h2 className=" text-xl md:text-2xl text-left w-full capitalize">
              About Me
            </h2>
            <div className="font-light text-sm sm:text-md md:text-base  ">
              <p>
                I am Kishore K, a Master of Computer Applications (MCA) student 
                at Kumaraguru College of Technology with a strong interest in Software Development, 
                Full Stack Development, Flutter, and Software Testing. I enjoy building practical 
                applications that solve real-world problems and continuously improving my programming 
                and problem-solving skills. During my internship at Aliyah Technology Solutions,
                I worked on HRMS web and mobile applications using React, Flutter, HTML, CSS, SQL, and REST APIs.
                I also gained experience in software testing, bug fixing, API integration, 
                and database management. My notable project, Validra, is a Smart Document Validity and 
                Renewal Notification application built using Flutter, 
                Firebase Authentication, and Google ML Kit OCR. I am currently looking for opportunities as 
                a Software Developer, Software Engineer, or Software Testing Engineer where I can contribute 
                and continue learning.
              </p>
              <p className="font-semibold">
                Explore my projects and experience below.
              </p>
            </div>
          </ItemLayout>

          <ItemLayout
            className={" col-span-full xs:col-span-6 lg:col-span-4 text-accent"}
          >
            <p className="font-semibold w-full text-left text-2xl sm:text-4xl">
              MCA Student
              <br />
              Software Developer 
              <br />
              Flutter Developer
            </p>
          </ItemLayout>

          <ItemLayout
            className={"col-span-full xs:col-span-6 lg:col-span-4 text-accent"}
          >
            <p className="font-semibold w-full text-left text-2xl sm:text-5xl">
             4-Month  
              <sub className="font-semibold text-base">Internship Experience</sub>
            </p>
          </ItemLayout>

          <ItemLayout
            className={
              "col-span-full xs:col-span-6 lg:col-span-4 text-accent"
            }
          >
            <Link
              href="https://drive.google.com/file/d/1y9JIYVcC_BFYReEHnpAldcu7N3JfEEAA/view?usp=sharing"
              target="_blank"
            >
              <div className="font-semibold w-full text-left text-3xl space-y-4">
                <p className="font-semibold">
                  Aliyah Technology Solutions
                </p>

                <ul className="font-light text-sm sm:text-md md:text-base list-disc list-inside text-white">
                  <li>Worked as a Software Development & Testing Intern.</li>
                  <li>Developed HRMS modules using React, Flutter, HTML, and CSS.</li>
                  <li>Worked with SQL databases and REST APIs.</li>
                  <li>Performed manual testing, regression testing, and bug fixing.</li>
                </ul>

                <p className="float-end font-semibold text-xs">
                  4-Month Internship
                </p>
              </div>
            </Link>
          </ItemLayout>

          <ItemLayout
            className={
              "col-span-full xs:col-span-6 lg:col-span-4 text-accent cursor-pointer"
            }
          >
            <Link
              href="https://drive.google.com/file/d/1y9JIYVcC_BFYReEHnpAldcu7N3JfEEAA/view?usp=sharing"
              target="_blank"
            >
              <div className="font-semibold w-full text-left text-3xl space-y-4">
                <p className="font-semibold">
                  Validra
                  <span className="font-semibold text-base"> - Smart Document Validity & Renewal App</span>
                </p>


                <ul className="font-light text-sm sm:text-md md:text-base list-disc list-inside text-white">
                  <li>Developed a Flutter-based mobile application.</li>
                  <li>Integrated Google ML Kit OCR to extract document details.</li>
                  <li>Implemented Firebase Authentication for secure login.</li>
                  <li>Designed automated expiry reminder notifications.</li>
                </ul>

                <p className="float-end font-semibold text-xs">
                  MCA Final Year Project
                </p>
              </div>
            </Link>
          </ItemLayout>

          <ItemLayout
            className={
              "col-span-full xs:col-span-6 lg:col-span-4 text-accent cursor-pointer"
            }
          >
            <div className="font-semibold w-full text-left text-3xl space-y-4">
              <p className="font-semibold">
                Education
              </p>

              <ul className="font-light text-sm sm:text-md md:text-base list-disc list-inside text-white">
                <li>
                  <b className="font-extrabold">
                    Master of Computer Applications (MCA)
                  </b>
                  <br />
                  Kumaraguru College of Technology
                  <br />
                  2024 - 2026
                </li>

                <li className="mt-3">
                  <b className="font-extrabold">
                    B.Sc. Mathematics
                  </b>
                  <br />
                  Sri Ramakrishna Mission Vidyalaya College of Arts and Science
                  <br />
                  2021 - 2024
                </li>
              </ul>

              <p className="float-end font-semibold text-xs">
                CGPA: 7.8 (MCA)
              </p>
            </div>
          </ItemLayout>





          <ItemLayout className={"col-span-full"}>
            <img
              className="w-full h-auto"
              src={`https://skillicons.dev/icons?i=python,java,flutter,dart,firebase,html,css,javascript,react,git,github,mysql,vscode`}
              alt="Kishore K"
              loading="lazy"
            />
          </ItemLayout>



        </div>
      </section>
    );
  };

  export default AboutDetails;
