 
      const searchWrapper = document.getElementById("searchWrapper");
      const searchWrapperbg = document.getElementById("searchWrapperbg");
      const searchPlaceholder = document.getElementById("searchPlaceholder");
      const desiredTopm = 10;

      function getSearchOffset() {
        // ukur dalam kondisi normal dulu (bukan fixed), biar akurat
        const wasFixed = searchWrapper.classList.contains("fixed");
        if (wasFixed) {
          searchWrapper.classList.remove(
            "fixed",
            "top-[16px]",
            "left-[16px]",
            "right-[16px]",
            "z-50",
            "mt-0",
          );
          searchWrapper.classList.add(
            "relative",
            "mt-20",
            "md:mt-10",
            "w-full",
          );
        }

        const offset =
          searchWrapper.getBoundingClientRect().top +
          window.scrollY -
          desiredTopm;

        if (wasFixed) {
          searchWrapper.classList.remove(
            "relative",
            "mt-20",
            "md:mt-10",
            "w-full",
          );
          searchWrapper.classList.add(
            "fixed",
            "top-[16px]",
            "left-[16px]",
            "right-[16px]",
            "z-50",
            "mt-0",
          );
        }

        return offset;
      }

      let searchOffset = getSearchOffset();

      function updateSearchBarState() {
        if (window.innerWidth >= 1024) {
          searchWrapper.classList.remove(
            "fixed",
            "top-[16px]",
            "left-[16px]",
            "right-[16px]",
            "z-50",
            "mt-0",
          );
          searchWrapper.classList.add(
            "relative",
            "mt-20",
            "md:mt-10",
            "w-full",
          );
          searchWrapperbg.classList.remove("bg-white/70", "text-black");
          searchWrapperbg.classList.add("bg-white/20", "text-white");
          searchPlaceholder.style.height = "0px";
          return;
        }

        if (window.scrollY > searchOffset) {
          if (!searchWrapper.classList.contains("fixed")) {
            const rect = searchWrapper.getBoundingClientRect();
            const style = window.getComputedStyle(searchWrapper);
            const marginTop = parseFloat(style.marginTop) || 0;
            searchPlaceholder.style.height = rect.height + marginTop + "px";
          }
          searchWrapper.classList.remove(
            "relative",
            "mt-20",
            "md:mt-10",
            "w-full",
          );
          searchWrapper.classList.add(
            "fixed",
            "top-[16px]",
            "left-[16px]",
            "right-[16px]",
            "z-50",
            "mt-0",
          );

          searchWrapperbg.classList.remove("bg-white/20", "text-white");
          searchWrapperbg.classList.add("bg-white/70", "text-black");
        } else {
          searchWrapper.classList.remove(
            "fixed",
            "top-[16px]",
            "left-[16px]",
            "right-[16px]",
            "z-50",
            "mt-0",
          );
          searchWrapper.classList.add("relative", "mt-20", "w-full");
          searchPlaceholder.style.height = "0px";

          searchWrapperbg.classList.remove("bg-white/70", "text-black");
          searchWrapperbg.classList.add("bg-white/20", "text-white");
        }
      }

      let resizeTimeout;
      window.addEventListener("resize", () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
          searchOffset = getSearchOffset();
          updateSearchBarState();
        }, 100);
      });

      let searchTicking = false;
      window.addEventListener("scroll", () => {
        if (searchTicking) return;
        searchTicking = true;
        requestAnimationFrame(() => {
          searchTicking = false;
          updateSearchBarState();
        });
      });

      // jalankan sekali di awal biar state awal juga bener
      updateSearchBarState();
  