import { FC } from 'react'
import { Card } from '@arco-design/web-react'
import { css } from '@emotion/css'

export const AddFloorsCard: FC = () => {
  return (
    <Card
      bordered={false}
      className={css`
        display: flex;
        flex-direction: column;
      `}
    ></Card>
  )
}
