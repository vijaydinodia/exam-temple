const divHeader = document.createElement("div");
divHeader.className = "header";
// create header tag //
const header = document.createElement("header");
header.className = "header_content";

// anchor tag for logo creating
const a = document.createElement("a");
a.href = "#logo";
a.classList.add("logo");

// Create <img> element
const logoImg = document.createElement("img");
logoImg.src = "exam temple logo.jpg";
logoImg.alt = "logo_image";
logoImg.classList.add("logo_icon");

// Create <span> element
const span = document.createElement("span");
span.classList.add("logo-text");
span.innerText = "Exam Temple";

// creating nav link

// Create <nav> element
const nav = document.createElement("nav");
nav.classList.add("nav");

// Menu items (text + href)
const menuItems = [
  { text: "Home", href: "#home" },
  { text: "Features", href: "#features" },
  { text: "Pricing", href: "pricing" },
  { text: "Blog", href: "#blog" },
  { text: "About", href: "#about" },
];

// Loop through items and create <a> tags

menuItems.forEach((item) => {
  const link = document.createElement("a");
  link.innerText = item.text;
  link.href = item.href;
  link.classList.add("nav-link");
  nav.appendChild(link);
});

//creating contact us

const contactA = document.createElement("a");
contactA.href = "#contact_us";
contactA.className = "contact-us";
contactA.innerText = "Contact us";

// ham image when we make responsive
const hamImg = document.createElement("img");
hamImg.className = "ham";
hamImg.src = "menu_24dp_5F6368_FILL0_wght400_GRAD0_opsz24.svg";
hamImg.alt = "";

// append navbar element
header.appendChild(a);
a.appendChild(logoImg);
a.appendChild(span);
header.appendChild(nav);
header.appendChild(contactA);
header.appendChild(hamImg);
divHeader.appendChild(header);
document.body.appendChild(divHeader);

//main content elements

//creating left box content :--->
const main = document.createElement("main");

const left_div_1 = document.createElement("div");
left_div_1.className = "left-box"; // FIXED: left_div → left_div_1

const left_box_p1 = document.createElement("p");
left_box_p1.className = "sub-title";

const left_box_h1 = document.createElement("h1");

const left_box_p2 = document.createElement("p");

const left_div_2 = document.createElement("div");
left_div_2.className = "button";

const left_button_1 = document.createElement("button");
left_button_1.className = "start-now";

const left_button_2 = document.createElement("button");
left_button_2.className = "tour";

left_box_p1.innerHTML = "Very proud to introduce";
left_box_h1.innerHTML = "welcome to Exam Temple Family";

left_box_p2.innerHTML =
  "Our innovation platform offers an effortless and seamless appoorch to learning , enpowering students of all ages to achive brighterfutures. Join us on a transformative journey to simplify educationand unlock your full potential";

left_button_1.innerHTML = "Start now";
left_button_2.innerHTML = "Take tour";

// Append left box content
main.appendChild(left_div_1);

left_div_1.appendChild(left_box_p1);
left_div_1.appendChild(left_box_h1);
left_div_1.appendChild(left_box_p2);

left_div_2.appendChild(left_button_1);
left_div_2.appendChild(left_button_2);

left_div_1.appendChild(left_div_2);

divHeader.appendChild(main);

//creating right box content :--->

const div_right = document.createElement("div");
div_right.className = "right-box";
const right_img = document.createElement("img");
right_img.src = "education img.jpg";

//append right box img into body : --->
div_right.appendChild(right_img);
main.appendChild(div_right);

//creating company container --->

const company_conatainer_div = document.createElement("div");
company_conatainer_div.className = "company-container";

const company_h2 = document.createElement("h2");
company_h2.innerHTML = "Trusted class by the best";

company_conatainer_div.appendChild(company_h2);
document.body.appendChild(company_conatainer_div);

//create company grid --->

const company_grid_box = document.createElement("div");
company_grid_box.className = "company-grid-box";

//store company data into array of object:--->

const companyData = [
  { src: "google logo.png", alt: "google logo", name: "Google" },
  { src: "Microsoft_logo.svg.png", alt: "microsoft logo", name: "Microsoft" },
  { src: "LinkedIn_logo_initials.png", alt: "linkden logo", name: "linkden" },
  { src: "Physics_wallah_logo.jpg", alt: "pw logo", name: "Physics wallah" },
];

// Use map to create each company box

companyData.map((item) => {
  const company_grid = document.createElement("div");
  company_grid.className = "company-grid";

  const img = document.createElement("img");
  img.src = item.src;
  img.alt = item.alt;

  const span = document.createElement("span");
  span.className = "logo-text";
  span.innerText = item.name;

  company_grid.appendChild(img);
  company_grid.appendChild(span);

  company_grid_box.appendChild(company_grid);
});

company_conatainer_div.appendChild(company_grid_box);

//creating card section --->

const card_container = document.createElement("div");
card_container.className = "card-container";
document.body.appendChild(card_container);

const card_container_header = document.createElement("div");
card_container_header.className = "card-container-header";
card_container.appendChild(card_container_header);

const card_h2_tag = document.createElement("h2");
card_h2_tag.innerHTML = "Our competitive advantage";
card_container_header.appendChild(card_h2_tag);

const header_desc_div = document.createElement("div");
header_desc_div.className = "header-desc";
card_container.appendChild(header_desc_div);

const header_desc_p_tag = document.createElement("p");
header_desc_p_tag.innerHTML =
  "This is a section of some simple filler text , also known as placeholder text. it share some charteridtics of real written text but is random or otherwise generated";
header_desc_div.appendChild(header_desc_p_tag);

const cards_div = document.createElement("div");
cards_div.className = "cards";
card_container.appendChild(cards_div);

// CARD 1
const card1 = document.createElement("div");
card1.className = "card1 grid-card";
cards_div.appendChild(card1);

const card1_img_div = document.createElement("div");
card1_img_div.className = "img";
card1.appendChild(card1_img_div);

const card1_img = document.createElement("img");
card1_img.src = "personlalized leraning.png";
card1_img.alt = "";
card1_img_div.appendChild(card1_img);

const card1_heading = document.createElement("div");
card1_heading.className = "heading";
card1.appendChild(card1_heading);

const card1_h3 = document.createElement("h3");
card1_h3.innerHTML = "Personalized Learning";
card1_heading.appendChild(card1_h3);

const card1_desc = document.createElement("div");
card1_desc.className = "card-desc";
card1.appendChild(card1_desc);

const card1_p = document.createElement("p");
card1_p.innerHTML =
  "Offer tailored learning experiences through AI and machine learning to cater to individual students needs";
card1_desc.appendChild(card1_p);

// CARD 2
const card2 = document.createElement("div");
card2.className = "card2 grid-card";
cards_div.appendChild(card2);

const card2_img_div = document.createElement("div");
card2_img_div.className = "img";
card2.appendChild(card2_img_div);

const card2_img = document.createElement("img");
card2_img.src = "afforadablity.jpg";
card2_img.alt = "";
card2_img_div.appendChild(card2_img);

const card2_heading = document.createElement("div");
card2_heading.className = "heading";
card2.appendChild(card2_heading);

const card2_h3 = document.createElement("h3");
card2_h3.innerHTML = "Afforadaility";
card2_heading.appendChild(card2_h3);

const card2_desc = document.createElement("div");
card2_desc.className = "card-desc";
card2.appendChild(card2_desc);

const card2_p = document.createElement("p");
card2_p.innerHTML =
  "Provide high-quality education at an affordable price point ,making it accessible to a broader auidence.";
card2_desc.appendChild(card2_p);

// CARD 3
const card3 = document.createElement("div");
card3.className = "card3 grid-card";
cards_div.appendChild(card3);

const card3_img_div = document.createElement("div");
card3_img_div.className = "img";
card3.appendChild(card3_img_div);

const card3_img = document.createElement("img");
card3_img.src = "partnership.png";
card3_img.alt = "";
card3_img_div.appendChild(card3_img);

const card3_heading = document.createElement("div");
card3_heading.className = "heading";
card3.appendChild(card3_heading);

const card3_h3 = document.createElement("h3");
card3_h3.innerHTML = "Industruy Partnership";
card3_heading.appendChild(card3_h3);

const card3_desc = document.createElement("div");
card3_desc.className = "card-desc";
card3.appendChild(card3_desc);

const card3_p = document.createElement("p");
card3_p.innerHTML =
  "Collabration with well-known companies to offer accredited courses and certifications, adding credibility to your offerings.";
card3_desc.appendChild(card3_p);

// CARD 4
const card4 = document.createElement("div");
card4.className = "card4 grid-card";
cards_div.appendChild(card4);

const card4_img_div = document.createElement("div");
card4_img_div.className = "img";
card4.appendChild(card4_img_div);

const card4_img = document.createElement("img");
card4_img.src = "Computer device icon.jpeg";
card4_img.alt = "";
card4_img_div.appendChild(card4_img);

const card4_heading = document.createElement("div");
card4_heading.className = "heading";
card4.appendChild(card4_heading);

const card4_h3 = document.createElement("h3");
card4_h3.innerHTML = "innovation Technology";
card4_heading.appendChild(card4_h3);

const card4_desc = document.createElement("div");
card4_desc.className = "card-desc";
card4.appendChild(card4_desc);

const card4_p = document.createElement("p");
card4_p.innerHTML =
  "Utilize cutting-edge technology, such as augmented relaity or virtual reality, to create immersive learning exprinces.";
card4_desc.appendChild(card4_p);

// CARD 5
const card5 = document.createElement("div");
card5.className = "card5 grid-card";
cards_div.appendChild(card5);

const card5_img_div = document.createElement("div");
card5_img_div.className = "img";
card5.appendChild(card5_img_div);

const card5_img = document.createElement("img");
card5_img.src = "responsive.jpg";
card5_img.alt = "";
card5_img_div.appendChild(card5_img);

const card5_heading = document.createElement("div");
card5_heading.className = "heading";
card5.appendChild(card5_heading);

const card5_h3 = document.createElement("h3");
card5_h3.innerHTML = "Responsive Support";
card5_heading.appendChild(card5_h3);

const card5_desc = document.createElement("div");
card5_desc.className = "card-desc";
card5.appendChild(card5_desc);

const card5_p = document.createElement("p");
card5_p.innerHTML =
  "Provide excepectional customer support and assitance to students and educators.";
card5_desc.appendChild(card5_p);

// CARD 6
const card6 = document.createElement("div");
card6.className = "card6 grid-card";
cards_div.appendChild(card6);

const card6_img_div = document.createElement("div");
card6_img_div.className = "img";
card6.appendChild(card6_img_div);

const card6_img = document.createElement("img");
card6_img.src = "anaylystic.jpg";
card6_img.alt = "";
card6_img_div.appendChild(card6_img);

const card6_heading = document.createElement("div");
card6_heading.className = "heading";
card6.appendChild(card6_heading);

const card6_h3 = document.createElement("h3");
card6_h3.innerHTML = "Analytics and Insights";
card6_heading.appendChild(card6_h3);

const card6_desc = document.createElement("div");
card6_desc.className = "card-desc";
card6.appendChild(card6_desc);

const card6_p = document.createElement("p");
card6_p.innerHTML =
  "Offer deatailed progress tracing and analytics to help students and teachers monitior performance and make data-driven decisions.";
card6_desc.appendChild(card6_p);

// testimaonial-container --->

const testimaonial_container_div = document.createElement("div");
testimaonial_container_div.className = "testimaonial-container";
document.body.appendChild(testimaonial_container_div);

const tesitmonail_title_div = document.createElement("div");
tesitmonail_title_div.className = "tesitmonail-title";
testimaonial_container_div.appendChild(tesitmonail_title_div);

const tesitmonail_title_h2 = document.createElement("h2");
tesitmonail_title_h2.innerHTML = "What other says About us";
tesitmonail_title_div.appendChild(tesitmonail_title_h2);

const tesitmonial_card_div = document.createElement("div");
tesitmonial_card_div.className = "tesitmonial-card";
testimaonial_container_div.appendChild(tesitmonial_card_div);

const testimonial_content_div = document.createElement("div");
testimonial_content_div.className = "testimonial-content";
tesitmonial_card_div.appendChild(testimonial_content_div);

// card 1 content --->

const tesitmonail_card1_div = document.createElement("div");
tesitmonail_card1_div.className = "tesitmonail-card1 common-card";
testimonial_content_div.appendChild(tesitmonail_card1_div);

const testimaonial_desc_1 = document.createElement("testimaonial-desc");
tesitmonail_card1_div.appendChild(testimaonial_desc_1);

const testimaonial_desc_p1 = document.createElement("p");
testimaonial_desc_p1.innerHTML =
  '"Exam temple revolutionized my classroom! Enagaging content and teacher resources make learning enjoyable. highly recommended for educaters."';
testimaonial_desc_1.appendChild(testimaonial_desc_p1);

const testimonial_avatar_1_div = document.createElement("div");
testimonial_avatar_1_div.className = "testimonial-avatar";
tesitmonail_card1_div.appendChild(testimonial_avatar_1_div);

const avatar_1_img = document.createElement("img");
avatar_1_img.src = "poonam avatar.jpg";
testimonial_avatar_1_div.appendChild(avatar_1_img);

const avatar_deatails_div_1 = document.createElement("div");
avatar_deatails_div_1.className = "avatar-deatails";
tesitmonail_card1_div.appendChild(avatar_deatails_div_1);

const avatar_deatails_div_1_h4 = document.createElement("h4");
avatar_deatails_div_1_h4.innerHTML = "Poonam kumari";
avatar_deatails_div_1.appendChild(avatar_deatails_div_1_h4);

const avatar_deatails_div_1_p = document.createElement("p");
avatar_deatails_div_1_p.innerHTML = "8th Grade English Teacher";
avatar_deatails_div_1.appendChild(avatar_deatails_div_1_p);

// card 2 --->

const tesitmonail_card2_div = document.createElement("div");
tesitmonail_card2_div.className = "testimonial-card2 common-card";
testimonial_content_div.appendChild(tesitmonail_card2_div);

const testimaonial_desc_2 = document.createElement("testimaonial-desc");
tesitmonail_card2_div.appendChild(testimaonial_desc_2);

const testimaonial_desc_p2 = document.createElement("p");
testimaonial_desc_p2.innerHTML =
  '"Exam temple transformed my learning journey.Exam temple online very hlepful for clearing my doubts."';
testimaonial_desc_2.appendChild(testimaonial_desc_p2);

const testimonial_avatar_2_div = document.createElement("div");
testimonial_avatar_2_div.className = "testimonial-avatar";
tesitmonail_card2_div.appendChild(testimonial_avatar_2_div);

const avatar_2_img = document.createElement("img");
avatar_2_img.src = "avatar2.jpg";
testimonial_avatar_2_div.appendChild(avatar_2_img);

const avatar_deatails_div_2 = document.createElement("div");
avatar_deatails_div_2.className = "avatar-deatails";
tesitmonail_card2_div.appendChild(avatar_deatails_div_2);

const avatar_deatails_div_2_h4 = document.createElement("h4");
avatar_deatails_div_2_h4.innerHTML = "Vikram";
avatar_deatails_div_2.appendChild(avatar_deatails_div_2_h4);

const avatar_deatails_div_2_p = document.createElement("p");
avatar_deatails_div_2_p.innerHTML = "SSC Asprints";
avatar_deatails_div_2.appendChild(avatar_deatails_div_2_p);

// card 3 --->

const tesitmonail_card3_div = document.createElement("div");
tesitmonail_card3_div.className = "tesitmonail-card3 common-card";
testimonial_content_div.appendChild(tesitmonail_card3_div);

const testimaonial_desc_3 = document.createElement("testimaonial-desc");
tesitmonail_card3_div.appendChild(testimaonial_desc_3);

const testimaonial_desc_p3 = document.createElement("p");
testimaonial_desc_p3.innerHTML =
  '"Exam temple , a true game changer! flexible content,tailored assesments and excellent support ."';
testimaonial_desc_3.appendChild(testimaonial_desc_p3);

const testimonial_avatar_3_div = document.createElement("div");
testimonial_avatar_3_div.className = "testimonial-avatar";
tesitmonail_card3_div.appendChild(testimonial_avatar_3_div);

const avatar_3_img = document.createElement("img");
avatar_3_img.src = "avatar3.jpg";
testimonial_avatar_3_div.appendChild(avatar_3_img);

const avatar_deatails_div_3 = document.createElement("div");
avatar_deatails_div_3.className = "avatar-deatails";
tesitmonail_card3_div.appendChild(avatar_deatails_div_3);

const avatar_deatails_div_3_h4 = document.createElement("h4");
avatar_deatails_div_3_h4.innerHTML = "Vijay";
avatar_deatails_div_3.appendChild(avatar_deatails_div_3_h4);

const avatar_deatails_div_3_p = document.createElement("p");
avatar_deatails_div_3_p.innerHTML = "Web developer";
avatar_deatails_div_3.appendChild(avatar_deatails_div_3_p);

//creating newslatter container --->

const div_newslatter_container = document.createElement("div");
div_newslatter_container.className = "newslatter-container";
document.body.appendChild(div_newslatter_container);

//creating newsletter left part :--->

const div_left_part = document.createElement("div");
div_left_part.className = "left-part";

const left_part_img = document.createElement("img");
left_part_img.src = "education img.jpg";

div_left_part.appendChild(left_part_img);
div_newslatter_container.appendChild(div_left_part);

//creating newsletter right part :--->

const div_right_part = document.createElement("div");
div_right_part.className = "right-part";

div_newslatter_container.appendChild(div_right_part);

const div_right_part_heading = document.createElement("div");
div_right_part_heading.className = "right-part-heading";

div_right_part.appendChild(div_right_part_heading);

const right_part_h2 = document.createElement("h2");
right_part_h2.innerHTML = "Get the latest updates";

div_right_part_heading.appendChild(right_part_h2);

const div_right_part_about = document.createElement("div");
div_right_part_about.className = "right-part-about";
div_right_part.appendChild(div_right_part_about);

const p_right_part_about = document.createElement("p");
p_right_part_about.innerHTML = "Sign up for our newslatte";
div_right_part_about.appendChild(p_right_part_about);

const div_right_part_email = document.createElement("div");
div_right_part_email.className = "right-part-email";
div_right_part.appendChild(div_right_part_email);

const right_part_input = document.createElement("input");
right_part_input.type = "emial";
right_part_input.id = "email";
right_part_input.placeholder = "Email";

div_right_part_email.appendChild(right_part_input);

const right_part_button = document.createElement("button");
right_part_button.className = "send-button";
right_part_button.innerHTML = "Send";

div_right_part_email.appendChild(right_part_button);

const div_right_part_footer = document.createElement("div");
div_right_part_footer.className = "right-part-footer";

div_right_part.appendChild(div_right_part_footer);

const p_right_footer = document.createElement("p");
p_right_footer.innerHTML = `By signing up to our newslatter you agree to our
            <a href="#">Term of service</a> and <a href="#">Privacy policy.</a>`;

div_right_part_footer.appendChild(p_right_footer);

// creating footer --->

const footer = document.createElement("footer");
document.body.appendChild(footer);

const footer_div = document.createElement("div");
footer_div.className = "footer";
footer.appendChild(footer_div);

const footer_container = document.createElement("div");
footer_container.className = "footer-contanier";
footer_div.appendChild(footer_container);

const footer_top = document.createElement("div");
footer_top.className = "footer-top";
footer_container.appendChild(footer_top);

const footer_logo = document.createElement("div");
footer_logo.className = "footer-logo";
footer_top.appendChild(footer_logo);

const footer_logo_img = document.createElement("img");
footer_logo_img.src = "exam temple logo.jpg";
footer_logo_img.alt = "exam temple logo";
footer_logo.appendChild(footer_logo_img);

const footer_logo_h2 = document.createElement("h2");
footer_logo_h2.innerHTML = "Exam Temple";
footer_logo.appendChild(footer_logo_h2);

const footer_about = document.createElement("div");
footer_about.className = "footer-about";
footer_top.appendChild(footer_about);

const footer_about_p = document.createElement("p");
footer_about_p.innerHTML = "Seamless Learning for Brighter Future.";
footer_about.appendChild(footer_about_p);

const social_div = document.createElement("div");
social_div.className = "social";
footer_top.appendChild(social_div);

const socialItems = [
  "insta b&w.jpg",
  "what b&w.jpg",
  "x b&w.jpg",
  "fb b&w.jpg",
];

socialItems.forEach((imgSrc) => {
  const span = document.createElement("span");
  span.className = "scial-link";

  const a = document.createElement("a");
  a.href = "#";

  const img = document.createElement("img");
  img.src = imgSrc;

  a.appendChild(img);
  span.appendChild(a);
  social_div.appendChild(span);
});

// creating footer grid :--->

const footer_grid = document.createElement("div");
footer_grid.className = "footer-grid";
footer_container.appendChild(footer_grid);

const footerColumnData = [
  {
    title: "Product",
    items: ["Overview", "Solutions", "pricing", "Customers"],
  },
  {
    title: "Comapny",
    items: ["About", "Invester Relations", "Jobs", "Press", "Blog"],
  },
  {
    title: "Support",
    items: ["Contact", "Documentation", "Chat", "FAQ"],
  },
  {
    title: "Legal",
    items: ["Term and Service", "Privacy policy", "Cookies Settings"],
  },
];

footerColumnData.forEach((col) => {
  const grid_col = document.createElement("div");
  grid_col.className = "grid-column";

  const h2 = document.createElement("h2");
  h2.innerHTML = col.title;
  grid_col.appendChild(h2);

  const ul = document.createElement("ul");

  col.items.forEach((item) => {
    const li = document.createElement("li");

    const a = document.createElement("a");
    a.href = "";
    a.innerHTML = item;

    li.appendChild(a);
    ul.appendChild(li);
  });

  grid_col.appendChild(ul);
  footer_grid.appendChild(grid_col);
});

// copyright
const copyright_div = document.createElement("div");
copyright_div.className = "copyright";
copyright_div.innerHTML = "&copy; All copyroghts Reserved Exam temple.";
footer.appendChild(copyright_div);
