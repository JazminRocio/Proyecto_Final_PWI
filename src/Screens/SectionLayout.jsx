import "./section.css"

function SectionLayout({ sidebar, children }) {
    return (
        <div className="screen-layout">
            {sidebar}
            <main className="section-main">{children}</main>
        </div>
    )
}

export default SectionLayout
