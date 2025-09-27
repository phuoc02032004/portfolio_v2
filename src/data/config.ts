const config = {
  title: "Nguyen Hong Phuoc | Full-Stack Developer",
  description: {
    long: "I am a Full-stack Developer with experience building websites for multiple companies, specializing in modern applications, interactive experiences and project creation.",
    short:
      "Discover the portfolio of Nguyen Hong Phuoc, a full-stack developer creating interactive web experiences and innovative projects.",
  },
  keywords: [
    "Nguyen Hong Phuoc",
    "portfolio",
    "full-stack developer",
    "creative technologist",
    "web development",
    "3D animations",
    "interactive websites",
    "Coding Ducks",
    "The Booking Desk",
    "Ghostchat",
    "web design",
    "GSAP",
    "React",
    "Next.js",
    "Spline",
    "Framer Motion",
  ],
  author: "Hong Phuoc",
  email: "connguaho@gmail.com",
  site: "https://nguyenhongphuoc.site",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "https://x.com/",
    linkedin: "https://www.linkedin.com/in/ph%C6%B0%E1%BB%9Bc-nguy%E1%BB%85n-53299b284/",
    instagram: "https://www.instagram.com/fuoc_0203/",
    facebook: "https://www.facebook.com/nguyen.phuoc.780670",
    github: "https://github.com/phuoc02032004",
  },
};
export { config };
