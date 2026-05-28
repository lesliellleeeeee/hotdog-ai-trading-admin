<script lang="ts">
import type { PropType, VNodeChild } from 'vue'
import { defineComponent, h, isVNode } from 'vue'

export interface Column<Row> {
  key: string
  title: string
  width?: number | string
  align?: 'left' | 'center' | 'right'
  render: (row: Row) => VNodeChild
}

function inferTitle(node: VNodeChild): string | undefined {
  if (node == null || typeof node === 'boolean') return undefined
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) {
    const parts = node.map((it) => inferTitle(it as any)).filter(Boolean) as string[]
    const joined = parts.join('')
    return joined ? joined : undefined
  }
  if (isVNode(node)) return inferTitle((node.children as any) ?? undefined)
  return undefined
}

export default defineComponent({
  name: 'DataTable',
  props: {
    columns: { type: Array as PropType<Column<any>[]>, required: true },
    rows: { type: Array as PropType<any[]>, required: true },
    rowKey: { type: Function as PropType<(row: any) => string>, required: true },
    onRowClick: { type: Function as PropType<(row: any) => void>, required: false },
    dense: { type: Boolean, default: false },
    emptyText: { type: String, default: '暂无数据' },
  },
  setup(props) {
    const minTableWidth = () => {
      const base = 120
      const total = props.columns.reduce((sum, c) => {
        if (typeof c.width === 'number') return sum + c.width
        if (typeof c.width === 'string') {
          const m = c.width.match(/^(\d+)(px)?$/)
          if (m) return sum + Number(m[1])
        }
        return sum + base
      }, 0)
      return Math.max(560, total)
    }

    const gridTemplateColumns = () => {
      return props.columns
        .map((c) => {
          if (typeof c.width === 'number') return `${c.width}px`
          if (typeof c.width === 'string') return c.width
          return 'minmax(120px, 1fr)'
        })
        .join(' ')
    }

    return () => {
      const clickable = Boolean(props.onRowClick)
      const grid = gridTemplateColumns()
      return h('div', { class: 'tableWrap' }, [
        h(
          'div',
          { class: ['table', props.dense ? 'table--dense' : ''], style: { minWidth: `${minTableWidth()}px` } },
          [
            h(
              'div',
              { class: 'table__head', style: { gridTemplateColumns: grid } },
              props.columns.map((c) =>
                h('div', { key: c.key, class: ['table__cell', 'table__cell--head', `align-${c.align ?? 'left'}`], title: c.title }, c.title)
              )
            ),
            props.rows.length === 0
              ? h('div', { class: 'table__empty' }, props.emptyText)
              : h(
                  'div',
                  { class: 'table__body' },
                  props.rows.map((row) => {
                    const key = props.rowKey(row)
                    const onClick = props.onRowClick ? () => props.onRowClick?.(row) : undefined
                    const onKeyDown = (e: KeyboardEvent) => {
                      if (!clickable) return
                      if (e.key === 'Enter' || e.key === ' ') props.onRowClick?.(row)
                    }
                    return h(
                      'div',
                      {
                        key,
                        class: ['table__row', clickable ? 'table__row--clickable' : ''],
                        style: { gridTemplateColumns: grid },
                        onClick,
                        role: clickable ? 'button' : undefined,
                        tabIndex: clickable ? 0 : undefined,
                        onKeydown: onKeyDown,
                      },
                      props.columns.map((c) => {
                        const rendered = c.render(row)
                        const title = inferTitle(rendered)
                        return h('div', { key: c.key, class: ['table__cell', `align-${c.align ?? 'left'}`], title }, rendered as any)
                      })
                    )
                  })
                ),
          ]
        ),
      ])
    }
  },
})
</script>
