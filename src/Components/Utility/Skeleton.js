import React from 'react'
import { Row } from 'react-bootstrap'

/**
 * Loading placeholders.
 *
 * Every one of these mirrors the real block it stands in for, so the page does
 * not jump when the data lands: same widths, same heights, same gutters. They
 * are drawn with the shimmer in index.css and are hidden from screen readers,
 * which get a plain "loading" line from the page instead.
 */

export const Sk = ({ className = '', style }) => (
    <span className={`sk ${className}`} style={style} aria-hidden="true" />
)

const Line = ({ width }) => <Sk className="sk-line" style={{ width }} />

// the product cards on the home page, the shop grid and the category pages
export const ProductGridSkeleton = ({ count = 8, cols = 'col-6 col-md-4 col-lg-3' }) => (
    <Row className="my-2 w-100 d-flex justify-content-between">
        {Array.from({ length: count }).map((item, index) => (
            <div key={index} className={`${cols} d-flex my-2`}>
                <div className="sk-card">
                    <Sk className="sk-img" />
                    <div className="sk-card-body">
                        <Line width="70%" />
                        <Line width="45%" />
                        <Line width="35%" />
                    </div>
                </div>
            </div>
        ))}
    </Row>
)

// the product page: gallery on one side, title, price and actions on the other
export const ProductDetailsSkeleton = () => (
    <Row className="my-4">
        <div className="col-12 col-md-6">
            <Sk className="sk-img sk-img-tall" />
            <div className="d-flex mt-2">
                {[0, 1, 2].map((index) => (
                    <Sk key={index} className="sk-thumb me-2" />
                ))}
            </div>
        </div>
        <div className="col-12 col-md-6">
            <Line width="80%" />
            <Line width="35%" />
            <Line width="55%" />
            <Line width="45%" />
            <Sk className="sk-block mt-3" />
        </div>
    </Row>
)

// orders, addresses, coupons, admin lists: rows of content in a panel
export const RowsSkeleton = ({ rows = 3, height = 96 }) => (
    <div className="sk-rows" aria-hidden="true">
        {Array.from({ length: rows }).map((item, index) => (
            <div key={index} className="sk-row" style={{ minHeight: height }}>
                <Sk className="sk-thumb" />
                <div className="sk-row-body">
                    <Line width="60%" />
                    <Line width="40%" />
                    <Line width="25%" />
                </div>
            </div>
        ))}
    </div>
)

// a form: labels and fields at the real field width
export const FormSkeleton = ({ fields = 3 }) => (
    <div className="sk-rows" aria-hidden="true">
        {Array.from({ length: fields }).map((item, index) => (
            <div key={index} className="sk-field-row">
                <Line width="120px" />
                <Sk className="sk-field" />
            </div>
        ))}
    </div>
)

// the inline label a busy button shows instead of its text
export const BusyLabel = ({ label }) => (
    <>
        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
        {label}
    </>
)
