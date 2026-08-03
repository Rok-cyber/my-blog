import type { ComponentPropsWithoutRef } from 'react'

const TableWrapper = ({ children, ...rest }: ComponentPropsWithoutRef<'table'>) => {
  return (
    <div className="w-full overflow-x-auto">
      <table {...rest}>{children}</table>
    </div>
  )
}

export default TableWrapper
