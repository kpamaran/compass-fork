import React from 'react';
import { render, screen } from '@mongodb-js/testing-library-compass';
import { CreateIndexForm } from './create-index-form';
import type { Field } from '../../modules/create-index';
import { expect } from 'chai';
import type { SinonSpy } from 'sinon';

import { setupStore } from '../../../test/setup-store';
import sinon from 'sinon';
import { Provider } from 'react-redux';

describe('CreateIndexForm', () => {
  let onTabClickSpy: SinonSpy;
  const store = setupStore();

  beforeEach(function () {
    onTabClickSpy = sinon.spy();
  });

  const renderComponent = () => {
    render(
      <Provider store={store}>
        <CreateIndexForm
          namespace="testNamespace"
          fields={
            [
              { name: 'field1', type: 'string' },
              { name: 'field2', type: 'number' },
            ] as Field[]
          }
          serverVersion="5.0.0"
          onSelectFieldNameClick={() => {}}
          onSelectFieldTypeClick={() => {}}
          onAddFieldClick={() => {}}
          onRemoveFieldClick={() => {}}
        />
      </Provider>
    );
  };

  it('renders the create index form', () => {
    renderComponent();
    expect(screen.getByTestId('create-index-form')).to.exist;
  });
});
