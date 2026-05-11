import { createExpenseCategory, getAllExpenseCategories } from '../services/expenseCategories.js'

export const registerExpenseCategory = async (req, res) => {
  try {
    const category = await createExpenseCategory(req.body)

    res.status(201).json({
      status: 201,
      message: 'Kategori başarıyla oluşturuldu',
      data: category,
    })
  } catch (error) {
    res.status(500).json({
      message: 'Kategori oluşturulurken hata oluştu',
      error: error.message,
    })
  }
}

export const listExpenseCategories = async (req, res) => {
  try {
    const categories = await getAllExpenseCategories()

    res.status(200).json({
      status: 200,
      data: categories,
    })
  } catch (error) {
    res.status(500).json({
      message: 'Kategoriler alınırken hata oluştu',
      error: error.message,
    })
  }
}
