import { useState } from 'react';
import { CustomerForm } from './CustomerForm';
import { Customer } from '../types';

export const CustomerRegisterPage = () => {
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (customerData: Customer) => {
    try {
      // Aqui você pode chamar sua API
      console.log('Dados do cliente:', customerData);

      // Simulando sucesso
      setSuccessMessage(`Cliente ${customerData.name} cadastrado com sucesso!`);
      setErrorMessage('');

      // Limpar mensagem após 3 segundos
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      setErrorMessage('Erro ao cadastrar cliente. Tente novamente.');
      setSuccessMessage('');
      console.error('Erro:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Cadastro de Cliente</h1>
          <p className="text-gray-600">Preencha os dados abaixo para registrar um novo cliente</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Mensagens de Feedback */}
          {successMessage && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800 font-medium">{successMessage}</p>
            </div>
          )}

          {errorMessage && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 font-medium">{errorMessage}</p>
            </div>
          )}

          {/* Formulário */}
          <CustomerForm onSubmit={handleSubmit} />
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-600 text-sm">
          <p>Todos os campos são obrigatórios</p>
        </div>
      </div>
    </div>
  );
};