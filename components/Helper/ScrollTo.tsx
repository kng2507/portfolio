export const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();

    const element = document.getElementById(sectionId);

    if (element) {
        const navbarHeight = 90;
        const offsetTop = element.offsetTop - navbarHeight;

        window.scrollTo({
            top: offsetTop,
            behavior: "smooth",
        });
    }
};