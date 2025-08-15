import { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, Search } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { useToast } from '@/hooks/use-toast.js'
import ApiService from '../lib/api.js'

function CustomizationsPage() {
  const [customizations, setCustomizations] = useState([])
  const [customers, setCustomers] = useState([])
  const [filteredCustomizations, setFilteredCustomizations] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingCustomization, setEditingCustomization] = useState(null)
  const [formData, setFormData] = useState({
    customer_id: '',
    object_type: '',
    size: '',
    length: '',
    width: '',
    description: ''
  })
  const { toast } = useToast()

  const objectTypes = ['Clothing', 'Poster', 'Tail', 'Other']
  const clothingSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

  useEffect(() => {
    loadData()
  }, [])

  useEffect(() => {
    // Filter customizations based on search term
    const filtered = customizations.filter(customization =>
      customization.customer_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customization.object_type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customization.description?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredCustomizations(filtered)
  }, [customizations, searchTerm])

  const loadData = async () => {
    try {
      setLoading(true)
      const [customizationsResponse, customersResponse] = await Promise.all([
        ApiService.getCustomizations(),
        ApiService.getCustomers()
      ])
      setCustomizations(customizationsResponse.records || [])
      setCustomers(customersResponse.records || [])
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de charger les données",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      // Prepare data based on object type
      const submitData = {
        customer_id: formData.customer_id,
        object_type: formData.object_type,
        description: formData.description
      }

      if (formData.object_type === 'Clothing') {
        submitData.size = formData.size
        submitData.length = null
        submitData.width = null
      } else {
        submitData.size = null
        submitData.length = parseFloat(formData.length) || null
        submitData.width = parseFloat(formData.width) || null
      }

      if (editingCustomization) {
        await ApiService.updateCustomization(editingCustomization.customization_id, submitData)
        toast({
          title: "Succès",
          description: "Personnalisation mise à jour avec succès",
        })
      } else {
        await ApiService.createCustomization(submitData)
        toast({
          title: "Succès",
          description: "Personnalisation créée avec succès",
        })
      }
      
      setIsDialogOpen(false)
      setEditingCustomization(null)
      resetForm()
      loadData()
    } catch (error) {
      toast({
        title: "Erreur",
        description: error.message || "Impossible de sauvegarder la personnalisation",
        variant: "destructive",
      })
    }
  }

  const handleEdit = (customization) => {
    setEditingCustomization(customization)
    setFormData({
      customer_id: customization.customer_id.toString(),
      object_type: customization.object_type,
      size: customization.size || '',
      length: customization.length || '',
      width: customization.width || '',
      description: customization.description || ''
    })
    setIsDialogOpen(true)
  }

  const handleDelete = async (customizationId) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette personnalisation ?')) return
    
    try {
      await ApiService.deleteCustomization(customizationId)
      toast({
        title: "Succès",
        description: "Personnalisation supprimée avec succès",
      })
      loadData()
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de supprimer la personnalisation",
        variant: "destructive",
      })
    }
  }

  const resetForm = () => {
    setFormData({
      customer_id: '',
      object_type: '',
      size: '',
      length: '',
      width: '',
      description: ''
    })
    setEditingCustomization(null)
  }

  const getObjectTypeBadge = (type) => {
    const colors = {
      'Clothing': 'bg-blue-100 text-blue-800',
      'Poster': 'bg-green-100 text-green-800',
      'Tail': 'bg-purple-100 text-purple-800',
      'Other': 'bg-gray-100 text-gray-800'
    }
    return <Badge className={colors[type] || colors.Other}>{type}</Badge>
  }

  const renderSpecifications = (customization) => {
    if (customization.object_type === 'Clothing') {
      return customization.size ? `Taille: ${customization.size}` : 'Aucune taille spécifiée'
    } else {
      const length = customization.length ? `${customization.length}cm` : 'N/A'
      const width = customization.width ? `${customization.width}cm` : 'N/A'
      return `${length} × ${width}`
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Personnalisations</h1>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm}>
              <Plus className="mr-2 h-4 w-4" />
              Ajouter une personnalisation
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{editingCustomization ? 'Modifier la personnalisation' : 'Ajouter une nouvelle personnalisation'}</DialogTitle>
              <DialogDescription>
                {editingCustomization ? 'Mettre à jour les détails de la personnalisation.' : 'Créer une nouvelle personnalisation pour un client.'}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="customer_id" className="text-right">
                    Client
                  </Label>
                  <Select
                    value={formData.customer_id}
                    onValueChange={(value) => setFormData({ ...formData, customer_id: value })}
                    required
                  >
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Sélectionner un client" />
                    </SelectTrigger>
                    <SelectContent>
                      {customers.map((customer) => (
                        <SelectItem key={customer.customer_id} value={customer.customer_id.toString()}>
                          {customer.first_name} {customer.last_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="object_type" className="text-right">
                    Type d'objet
                  </Label>
                  <Select
                    value={formData.object_type}
                    onValueChange={(value) => setFormData({ ...formData, object_type: value, size: '', length: '', width: '' })}
                    required
                  >
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Sélectionner le type d'objet" />
                    </SelectTrigger>
                    <SelectContent>
                      {objectTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Conditional fields based on object type */}
                {formData.object_type === 'Clothing' ? (
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="size" className="text-right">
                      Taille
                    </Label>
                    <Select
                      value={formData.size}
                      onValueChange={(value) => setFormData({ ...formData, size: value })}
                      required
                    >
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Sélectionner la taille" />
                      </SelectTrigger>
                      <SelectContent>
                        {clothingSizes.map((size) => (
                          <SelectItem key={size} value={size}>
                            {size}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                ) : formData.object_type && formData.object_type !== 'Clothing' ? (
                  <>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="length" className="text-right">
                        Longueur (cm)
                      </Label>
                      <Input
                        id="length"
                        type="number"
                        step="0.01"
                        value={formData.length}
                        onChange={(e) => setFormData({ ...formData, length: e.target.value })}
                        className="col-span-3"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="width" className="text-right">
                        Largeur (cm)
                      </Label>
                      <Input
                        id="width"
                        type="number"
                        step="0.01"
                        value={formData.width}
                        onChange={(e) => setFormData({ ...formData, width: e.target.value })}
                        className="col-span-3"
                        required
                      />
                    </div>
                  </>
                ) : null}

                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="description" className="text-right">
                    Description
                  </Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="col-span-3"
                    placeholder="Description optionnelle..."
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">
                  {editingCustomization ? 'Mettre à jour la personnalisation' : 'Créer la personnalisation'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <div className="flex items-center space-x-2">
        <Search className="h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Rechercher des personnalisations..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
      </div>

      {/* Customizations Table */}
      <Card>
        <CardHeader>
          <CardTitle>Toutes les personnalisations</CardTitle>
          <CardDescription>
            Gérer les personnalisations des clients
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-4">Chargement des personnalisations...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Client</TableHead>
                  <TableHead>Type d'objet</TableHead>
                  <TableHead>Spécifications</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Créé le</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCustomizations.length > 0 ? (
                  filteredCustomizations.map((customization) => (
                    <TableRow key={customization.customization_id}>
                      <TableCell className="font-medium">
                        {customization.customer_name || 'Client inconnu'}
                      </TableCell>
                      <TableCell>
                        {getObjectTypeBadge(customization.object_type)}
                      </TableCell>
                      <TableCell>{renderSpecifications(customization)}</TableCell>
                      <TableCell className="max-w-xs truncate">
                        {customization.description || 'Aucune description'}
                      </TableCell>
                      <TableCell>{new Date(customization.created_at).toLocaleDateString()}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(customization)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(customization.customization_id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-4">
                      {searchTerm ? 'Aucune personnalisation trouvée correspondant à votre recherche.' : 'Aucune personnalisation trouvée.'}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default CustomizationsPage

