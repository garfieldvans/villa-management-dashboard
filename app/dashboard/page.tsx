'use client'

import Header from '@/components/layouts/header'
import './dashboard.css'
import React from 'react'
import { GrOverview } from 'react-icons/gr'
import { overviewStats } from '@/utils/data'
import OverviewCard from '@/components/dashboard/overviewCards'
import { ImStatsBars } from 'react-icons/im'
import { TbHistoryToggle } from 'react-icons/tb'
import { VscFeedback } from 'react-icons/vsc'
import { Paper, Table, TableContainer, TableHead } from '@mui/material'

function Dashboard() {
  return (
    <div className="main-container">
      <div className="main-content p-3">
        <div className="content-section p-2">
          <h2 className='content-title'><ImStatsBars size={20} /> Overview</h2>
          <div className="overview-grid grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {overviewStats.map((stat, index) => (
              <OverviewCard
                key={index}
                title={stat.textTitle}
                value={stat.value}
                subtitle={stat.boldTitle}
              />
            ))}

          </div>
        </div>

        <div className="section-group flex gap-6 justify-between mb-8">
          <div className="content-section p-2 section-large">
            <h2 className='content-title'><TbHistoryToggle size={20} /> Recent Activity</h2>
            <TableContainer component={Paper}>
              <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>

                </TableHead>
              </Table>

            </TableContainer>
          </div>

          <div className="content-section p-2 section-small">
            <h2 className='content-title'><VscFeedback size={20} /> Customer Feedback</h2>
            <div className="list feedback-list">
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Dashboard