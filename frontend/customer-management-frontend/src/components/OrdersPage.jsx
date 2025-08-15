import { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, Search, Clock, CheckCircle, AlertTriangle, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Checkbox } from '@/components/ui/checkbox.jsx'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { useToast } from '@/hooks/use-toast.js'
import ApiService from '../lib/api.js'

function OrdersPage() {
  const [orders, setOrders] = useState([])
  const [customizations, setCustomizations] = useState([])
  const [filteredOrders, setFilteredOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingOrder, setEditingOrder] = useState(null)
  const [formData, setFormData] = useState({
    customization_id: '',
    order_date: '',
    collection_date: '',
    is_completed: false
  })
  const { toast } = useToast()

  useEffect(() => {
    loadData()
  }, [])

  useEffect(() => {
    // Filter orders based on search term and status
    let filtered = orders.filter(order =>
      order.customer_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.object_type?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customization_description?.toLowerCase().includes(searchTerm.toLowerCase())
    )

    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => 
        order.customization_status.toLowerCase().replace(' ', '') === statusFilter
      )
    }

    setFilteredOrders(filtered)
  }, [orders, searchTerm, statusFilter])

  const loadData = async () => {
    try {
      setLoading(true)
      const [ordersResponse, customizationsResponse] = await Promise.all([
        ApiService.getOrders(),
        ApiService.getCustomizations()
      ])
      setOrders(ordersResponse.records || [])
      setCustomizations(customizationsResponse.records || [])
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
      const submitData = {
        customization_id: parseInt(formData.customization_id),
        order_date: formData.order_date,
        collection_date: formData.collection_date,
        is_completed: formData.is_completed
      }

      if (editingOrder) {
        await ApiService.updateOrder(editingOrder.order_id, submitData)
        toast({
          title: "Succès",
          description: "Commande mise à jour avec succès",
        })
      } else {
        await ApiService.createOrder(submitData)
        toast({
          title: "Succès",
          description: "Commande créée avec succès",
        })
      }
      
      setIsDialogOpen(false)
      setEditingOrder(null)
      resetForm()
      loadData()
    } catch (error) {
      toast({
        title: "Erreur",
        description: error.message || "Impossible de sauvegarder la commande",
        variant: "destructive",
      })
    }
  }

  const handleEdit = (order) => {
    setEditingOrder(order)
    setFormData({
      customization_id: order.customization_id.toString(),
      order_date: order.order_date,
      collection_date: order.collection_date,
      is_completed: Boolean(order.is_completed)
    })
    setIsDialogOpen(true)
  }

  const handleDelete = async (orderId) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette commande ?')) return
    
    try {
      await ApiService.deleteOrder(orderId)
      toast({
        title: "Succès",
        description: "Commande supprimée avec succès",
      })
      loadData()
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de supprimer la commande",
        variant: "destructive",
      })
    }
  }

  const handleUpdateStatuses = async () => {
    try {
      await ApiService.updateOrderStatuses()
      toast({
        title: "Succès",
        description: "Statuts des commandes mis à jour avec succès",
      })
      loadData()
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de mettre à jour les statuts des commandes",
        variant: "destructive",
      })
    }
  }

  const resetForm = () => {
    setFormData({
      customization_id: '',
      order_date: '',
      collection_date: '',
      is_completed: false
    })
    setEditingOrder(null)
  }

  const getStatusBadge = (status) => {
    const variants = {
      'In Progress': { variant: 'default', icon: Clock, className: 'bg-blue-100 text-blue-800' },
      'Late': { variant: 'destructive', icon: AlertTriangle, className: 'bg-red-100 text-red-800' },
      'Completed': { variant: 'secondary', icon: CheckCircle, className: 'bg-green-100 text-green-800' }
    }
    
    const config = variants[status] || variants['In Progress']
    const Icon = config.icon
    
    return (
      <Badge className={`flex items-center gap-1 ${config.className}`}>
        <Icon className="h-3 w-3" />
        {status === 'In Progress' ? 'En cours' : status === 'Late' ? 'En retard' : 'Terminé'}
      </Badge>
    )
  }

  const getTodayDate = () => {
    return new Date().toISOString().split('T')[0]
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Commandes</h1>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={handleUpdateStatuses}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Mettre à jour les statuts
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm}>
                <Plus className="mr-2 h-4 w-4" />
                Ajouter une commande
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>{editingOrder ? 'Modifier la commande' : 'Ajouter une nouvelle commande'}</DialogTitle>
                <DialogDescription>
                  {editingOrder ? 'Mettre à jour les détails de la commande.' : 'Créer une nouvelle commande pour une personnalisation.'}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit}>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="customization_id" className="text-right">
                      Personnalisation
                    </Label>
                    <Select
                      value={formData.customization_id}
                      onValueChange={(value) => setFormData({ ...formData, customization_id: value })}
                      required
                    >
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Sélectionner une personnalisation" />
                      </SelectTrigger>
                      <SelectContent>
                        {customizations.map((customization) => (
                          <SelectItem key={customization.customization_id} value={customization.customization_id.toString()}>
                            {customization.customer_name} - {customization.object_type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="order_date" className="text-right">
                      Date de commande
                    </Label>
                    <Input
                      id="order_date"
                      type="date"
                      value={formData.order_date}
                      onChange={(e) => setFormData({ ...formData, order_date: e.target.value })}
                      className="col-span-3"
                      max={getTodayDate()}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="collection_date" className="text-right">
                      Date de collecte
                    </Label>
                    <Input
                      id="collection_date"
                      type="date"
                      value={formData.collection_date}
                      onChange={(e) => setFormData({ ...formData, collection_date: e.target.value })}
                      className="col-span-3"
                      min={formData.order_date || getTodayDate()}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="is_completed" className="text-right">
                      Terminé
                    </Label>
                    <div className="col-span-3">
                      <Checkbox
                        id="is_completed"
                        checked={formData.is_completed}
                        onCheckedChange={(checked) => setFormData({ ...formData, is_completed: checked })}
                      />
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit">
                    {editingOrder ? 'Mettre à jour la commande' : 'Créer la commande'}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Search className="h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher des commandes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-sm"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filtrer par statut" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les statuts</SelectItem>
            <SelectItem value="inprogress">En cours</SelectItem>
            <SelectItem value="late">En retard</SelectItem>
            <SelectItem value="completed">Terminé</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Orders Table */}
      <Card>
        <CardHeader>
          <CardTitle>Toutes les commandes</CardTitle>
          <CardDescription>
            Gérer les commandes des clients et suivre leur statut
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-4">Chargement des commandes...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Client</TableHead>
                  <TableHead>Personnalisation</TableHead>
                  <TableHead>Date de commande</TableHead>
                  <TableHead>Date de collecte</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Terminé</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.length > 0 ? (
                  filteredOrders.map((order) => (
                    <TableRow key={order.order_id}>
                      <TableCell className="font-medium">
                        {order.customer_name || 'Client inconnu'}
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{order.object_type}</div>
                          <div className="text-sm text-muted-foreground">
                            {order.customization_description || 'Aucune description'}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{new Date(order.order_date).toLocaleDateString()}</TableCell>
                      <TableCell>{new Date(order.collection_date).toLocaleDateString()}</TableCell>
                      <TableCell>
                        {getStatusBadge(order.customization_status)}
                      </TableCell>
                      <TableCell>
                        {order.is_completed ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <Clock className="h-4 w-4 text-gray-400" />
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(order)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(order.order_id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-4">
                      {searchTerm || statusFilter !== 'all' ? 'Aucune commande trouvée correspondant à vos critères.' : 'Aucune commande trouvée.'}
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

export default OrdersPage

