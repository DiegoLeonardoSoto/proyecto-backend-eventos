function validate(schema, property = 'body') {
    return (req, res, next) => {
        const parsed = schema.safeParse(req[property] ?? {})
        if (!parsed.success) {
            return res.status(400).json({
                status: 'error',
                message: parsed.error.issues.map((i)=> i.message).join(", ")
            })
        }

        if (property === 'query' || property === 'params') {
          Object.defineProperty(req, property, {
              value: parsed.data,
              writable: true,
              configurable: true,
              enumerable: true,
          })
        } else {
          req[property] = parsed.data
        }

        return next()
    }
}

export const  validateBody = (schema) => validate(schema, 'body')
export const validateParams = (schema) => validate(schema, 'params')
export const validateQuery = (schema) => validate(schema, 'query')
