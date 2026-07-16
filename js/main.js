/* 
  =========================================
  S Srikanth - Personal Portfolio JavaScript
  Interactive Visual Logic & Particle Engine
  =========================================
*/

document.addEventListener("DOMContentLoaded", () => {
  
  // ==========================================
  // 1. PRELOADER
  // ==========================================
  const preloader = document.getElementById("preloader");
  window.addEventListener("load", () => {
    if (preloader) {
      preloader.style.opacity = "0";
      preloader.style.visibility = "hidden";
    }
  });

  // Fallback in case load event takes too long
  setTimeout(() => {
    if (preloader && preloader.style.visibility !== "hidden") {
      preloader.style.opacity = "0";
      preloader.style.visibility = "hidden";
    }
  }, 2000);


  // ==========================================
  // 2. CUSTOM CURSOR
  // ==========================================
  const cursorDot = document.querySelector(".custom-cursor");
  const cursorOutline = document.querySelector(".custom-cursor-outline");
  
  if (cursorDot && cursorOutline && window.innerWidth > 1024) {
    let mouseX = 0;
    let mouseY = 0;
    let outlineX = 0;
    let outlineY = 0;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Update small dot instantly
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    // Smooth animation loop for the outer cursor outline
    const animateOutline = () => {
      // Lerp (Linear Interpolation) for smooth following
      outlineX += (mouseX - outlineX) * 0.12;
      outlineY += (mouseY - outlineY) * 0.12;

      cursorOutline.style.left = `${outlineX}px`;
      cursorOutline.style.top = `${outlineY}px`;

      requestAnimationFrame(animateOutline);
    };
    requestAnimationFrame(animateOutline);

    // Dynamic scaling hover effects for links & buttons
    const interactiveElements = document.querySelectorAll("a, button, .btn, .social-icon, .form-input, .timeline-item");
    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        document.body.classList.add("cursor-hover");
      });
      el.addEventListener("mouseleave", () => {
        document.body.classList.remove("cursor-hover");
      });
    });
  }


  // ==========================================
  // 3. DARK / LIGHT THEME TOGGLE
  // ==========================================
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector("i") : null;
  const currentTheme = localStorage.getItem("theme") || "dark";

  // Initialize theme
  document.body.setAttribute("data-theme", currentTheme);
  updateThemeIcon(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const activeTheme = document.body.getAttribute("data-theme");
      const nextTheme = activeTheme === "dark" ? "light" : "dark";
      
      document.body.setAttribute("data-theme", nextTheme);
      localStorage.setItem("theme", nextTheme);
      updateThemeIcon(nextTheme);
      
      showToast(
        nextTheme === "dark" 
          ? "Switched to Deep Dark Mode" 
          : "Switched to Frosted Light Mode", 
        "success"
      );
    });
  }

  function updateThemeIcon(theme) {
    if (!themeIcon) return;
    if (theme === "light") {
      themeIcon.className = "fa-solid fa-moon";
    } else {
      themeIcon.className = "fa-solid fa-sun";
    }
  }


  // ==========================================
  // 4. SCROLL PROGRESS & HEADER CONTROL
  // ==========================================
  const header = document.querySelector(".header");
  const scrollProgressBar = document.getElementById("scroll-progress");
  const backToTopBtn = document.getElementById("back-to-top");

  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY;
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Scroll progress bar width
    if (scrollProgressBar && windowHeight > 0) {
      const scrollPercent = (scrollPos / windowHeight) * 100;
      scrollProgressBar.style.width = `${scrollPercent}%`;
    }

    // Sticky Navigation Bar styling on scroll
    if (header) {
      if (scrollPos > 50) {
        header.classList.add("header-scrolled");
      } else {
        header.classList.remove("header-scrolled");
      }
    }

    // Back to top visibility
    if (backToTopBtn) {
      if (scrollPos > 400) {
        backToTopBtn.classList.add("visible");
      } else {
        backToTopBtn.classList.remove("visible");
      }
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }


  // ==========================================
  // 5. MOBILE DRAWER NAVIGATION MENU
  // ==========================================
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (hamburger && navMenu) {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      }
    });
  });

  // Active navigation links update on scroll
  const sections = document.querySelectorAll("section");
  window.addEventListener("scroll", () => {
    let currentActive = "";
    sections.forEach((sec) => {
      const sectionTop = sec.offsetTop;
      const sectionHeight = sec.clientHeight;
      if (window.scrollY >= sectionTop - 150) {
        currentActive = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href").slice(1) === currentActive) {
        link.classList.add("active");
      }
    });
  });


  // ==========================================
  // 6. HERO TYPING EFFECT
  // ==========================================
  const typedTextEl = document.querySelector(".typing-text");
  if (typedTextEl) {
    const roles = ["Java Developer", "Web Developer", "Data Analyst"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const typeRole = () => {
      const currentRole = roles[roleIndex];
      
      if (isDeleting) {
        // Deleting characters
        typedTextEl.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50; // faster deletion
      } else {
        // Adding characters
        typedTextEl.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 120; // normal speed
      }

      if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typingSpeed = 2000; // pause at full word
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 500; // pause before next word
      }

      setTimeout(typeRole, typingSpeed);
    };
    
    // Start the typist
    setTimeout(typeRole, 1000);
  }


  // ==========================================
  // 7. CANVAS PARTICLE ENGINE
  // ==========================================
  const canvas = document.getElementById("particle-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let particles = [];
    const maxParticles = window.innerWidth < 768 ? 40 : 85;
    const connectionDist = 120;
    let mouse = { x: null, y: null, radius: 150 };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Track mouse hover contextually on canvas
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    window.addEventListener("mouseleave", () => {
      mouse.x = null;
      mouse.y = null;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 2 + 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce on boundaries
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

        // Move away slightly from mouse cursor (interactive repulsion)
        if (mouse.x !== null && mouse.y !== null) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            this.x += (dx / dist) * force * 2;
            this.y += (dy / dist) * force * 2;
          }
        }
      }

      draw() {
        const theme = document.body.getAttribute("data-theme");
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = theme === "light" 
          ? "rgba(139, 92, 246, 0.4)" 
          : "rgba(6, 182, 212, 0.4)";
        ctx.fill();
      }
    }

    // Initialize particles
    const initParticles = () => {
      particles = [];
      for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
      }
    };
    initParticles();

    // Render loop
    const animateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const theme = document.body.getAttribute("data-theme");
      const strokeColor = theme === "light" 
        ? "rgba(139, 92, 246, " 
        : "rgba(6, 182, 212, ";

      // Render lines between proximate nodes
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.hypot(dx, dy);

          if (dist < connectionDist) {
            const alpha = (1 - (dist / connectionDist)) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = strokeColor + alpha + ")";
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animateParticles);
    };
    animateParticles();
  }


  // ==========================================
  // 8. SCROLL REVEAL & SKILLS PROGRESS ANIMATION
  // ==========================================
  const revealElements = document.querySelectorAll(".reveal-hidden, .reveal-left, .reveal-right");
  const skillBars = document.querySelectorAll(".skill-bar");

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-visible");
        
        // Trigger individual skills progress bar animations inside categories
        if (entry.target.classList.contains("skills-category")) {
          const barsInCat = entry.target.querySelectorAll(".skill-bar");
          barsInCat.forEach((bar) => {
            const percent = bar.getAttribute("data-percent");
            bar.style.width = percent;
          });
        }
        
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -50px 0px"
  });

  revealElements.forEach((el) => {
    revealObserver.observe(el);
  });

  // Backup for direct category elements
  const skillCategories = document.querySelectorAll(".skills-category");
  skillCategories.forEach((cat) => {
    revealObserver.observe(cat);
  });


  // ==========================================
  // 9. CONTACT FORM VALIDATOR & FEEDBACK SYSTEM
  // ==========================================
  const contactForm = document.getElementById("portfolio-contact-form");
  
  if (contactForm) {
    const inputs = contactForm.querySelectorAll(".form-input");

    // Float label indicator checks (safeguard value resets)
    inputs.forEach((input) => {
      input.addEventListener("blur", () => {
        if (input.value !== "") {
          input.classList.add("has-value");
        } else {
          input.classList.remove("has-value");
        }
      });
    });

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = document.getElementById("form-name").value.trim();
      const email = document.getElementById("form-email").value.trim();
      const subject = document.getElementById("form-subject").value.trim();
      const message = document.getElementById("form-message").value.trim();
      
      // Simple client side validation check
      if (!name || !email || !subject || !message) {
        showToast("Please fill in all form details", "error");
        return;
      }

      if (!validateEmail(email)) {
        showToast("Please enter a valid email address", "error");
        return;
      }

      // Successful simulation
      showToast("Thank you, Srikanth will receive your message soon!", "success");
      contactForm.reset();
      
      // Reset input floating classes
      inputs.forEach(input => input.classList.remove("has-value"));
    });
  }

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }


  // ==========================================
  // 10. TOAST CREATION FACTORY
  // ==========================================
  const toastContainer = document.getElementById("toast-container");
  
  function showToast(message, type = "success") {
    if (!toastContainer) return;

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    const icon = document.createElement("i");
    icon.className = type === "success" 
      ? "fa-solid fa-circle-check" 
      : "fa-solid fa-circle-exclamation";
      
    const textNode = document.createTextNode(message);
    
    toast.appendChild(icon);
    toast.appendChild(textNode);
    toastContainer.appendChild(toast);
    
    // Clear toast after timeout
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(50px)";
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 4000);
  }
});
